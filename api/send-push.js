// Vercel Serverless Function: /api/send-push
// Broadcasts Web Push Notifications to all registered mobile phones (Android / iOS 16.4+) & desktops
// Complies with RFC 8291 (Web Push Encryption aes128gcm) and RFC 8292 (VAPID)

import crypto from 'crypto';
import https from 'https';
import http from 'http';
import { URL } from 'url';

const VAPID_PUBLIC_KEY = 'BPom_ehY5EsA1K6RXTv0BOsnvwNbQSaq4PRVyW7u7Sxwvm-oplsn6T9zqSLuOFtZijdE-JHpoh4cNM-Xi47bOeA';
const VAPID_PRIVATE_KEY = 'NtN4GhapZJwiUDWudZO60SPk_SpJIrWUK8HLMWPQD64';
const VAPID_SUBJECT = 'mailto:principal@rathinamcollege.edu.in';

function base64UrlToBuffer(b64url) {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  return Buffer.from(b64, 'base64');
}

function bufferToBase64Url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Convert OpenSSL / Node DER signature to IEEE P1363 (64 bytes: R(32) || S(32)) required by RFC 7515 & Google FCM
function derToRaw(derSig) {
  if (derSig.length === 64) return derSig;
  let offset = 2;
  if (derSig[1] & 0x80) offset += (derSig[1] & 0x7f);

  offset++; // 0x02
  let rLen = derSig[offset++];
  let r = derSig.subarray(offset, offset + rLen);
  offset += rLen;

  offset++; // 0x02
  let sLen = derSig[offset++];
  let s = derSig.subarray(offset, offset + sLen);

  if (r.length === 33 && r[0] === 0) r = r.subarray(1);
  if (s.length === 33 && s[0] === 0) s = s.subarray(1);

  const rawR = Buffer.alloc(32);
  r.copy(rawR, 32 - r.length);
  const rawS = Buffer.alloc(32);
  s.copy(rawS, 32 - s.length);

  return Buffer.concat([rawR, rawS]);
}

// Convert VAPID raw private key (32 bytes) to PKCS#8 DER for Node crypto.sign
function getVapidPrivateKeyObject() {
  const privBytes = base64UrlToBuffer(VAPID_PRIVATE_KEY);
  const pubBytes = base64UrlToBuffer(VAPID_PUBLIC_KEY);
  
  // Standard PKCS#8 prefix for SECP256R1 (P-256)
  const pkcs8Header = Buffer.from('308187020100301306072a8648ce3d020106082a8648ce3d030107046d306b0201010420', 'hex');
  const pubHeader = Buffer.from('a144034200', 'hex');
  
  const der = Buffer.concat([pkcs8Header, privBytes, pubHeader, pubBytes]);
  return crypto.createPrivateKey({ key: der, format: 'der', type: 'pkcs8' });
}

function createVapidJwt(audience) {
  const header = JSON.stringify({ typ: 'JWT', alg: 'ES256' });
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payload = JSON.stringify({ aud: audience, exp: exp, sub: VAPID_SUBJECT });

  const encHeader = bufferToBase64Url(Buffer.from(header));
  const encPayload = bufferToBase64Url(Buffer.from(payload));
  const signingInput = `${encHeader}.${encPayload}`;

  const privKey = getVapidPrivateKeyObject();
  const derSig = crypto.sign('SHA256', Buffer.from(signingInput), privKey);
  const rawSig = derToRaw(derSig);

  return `${signingInput}.${bufferToBase64Url(rawSig)}`;
}

// RFC 8291 Content Encryption for Web Push (aes128gcm)
function encryptPayload(payloadText, clientP256dhB64, clientAuthB64) {
  const clientPublicKey = base64UrlToBuffer(clientP256dhB64);
  const clientAuth = base64UrlToBuffer(clientAuthB64);

  // 1. Generate local ephemeral ECDH keypair
  const localEcdh = crypto.createECDH('prime256v1');
  localEcdh.generateKeys();
  const localPublicKey = localEcdh.getPublicKey(); // 65 bytes uncompressed (0x04...)

  // 2. Compute shared ECDH secret (32 bytes)
  const sharedSecret = localEcdh.computeSecret(clientPublicKey);

  // 3. Derive IKM using HKDF: authInfo = "WebPush: info\0" || client_pub || server_pub
  const authInfo = Buffer.concat([Buffer.from('WebPush: info\0', 'utf8'), clientPublicKey, localPublicKey]);
  const ikm = crypto.hkdfSync('sha256', sharedSecret, clientAuth, authInfo, 32);

  // 4. Derive CEK (16 bytes) and Nonce (12 bytes) using random 16-byte salt
  const salt = crypto.randomBytes(16);
  const cek = crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0', 'utf8'), 16);
  const nonce = crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0', 'utf8'), 12);

  // 5. Pad payload with delimiter 0x02 (last record)
  const plaintext = Buffer.concat([Buffer.from(payloadText, 'utf8'), Buffer.from([2])]);

  // 6. Encrypt with AES-128-GCM
  const cipher = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  // 7. Binary format: salt(16) + rs(4) + idlen(1) + serverPublicKey(65) + ciphertext + tag(16)
  const rs = Buffer.from([0, 0, 16, 0]); // 4096 record size
  const idlen = Buffer.from([localPublicKey.length]);
  return Buffer.concat([salt, rs, idlen, localPublicKey, encrypted, tag]);
}

function sendSinglePush(subscription, payloadData) {
  return new Promise((resolve) => {
    try {
      if (!subscription || !subscription.endpoint) {
        return resolve({ success: false, error: 'No endpoint provided' });
      }

      const endpointUrl = new URL(subscription.endpoint);
      const audience = `${endpointUrl.protocol}//${endpointUrl.host}`;
      const vapidToken = createVapidJwt(audience);

      let bodyBuffer = null;
      const headers = {
        'TTL': '86400',
        'Urgency': 'high',
        'Topic': 'announcements',
        'Authorization': `vapid t=${vapidToken}, k=${VAPID_PUBLIC_KEY}`
      };

      if (subscription.keys && subscription.keys.p256dh && subscription.keys.auth) {
        const payloadString = JSON.stringify(payloadData);
        bodyBuffer = encryptPayload(payloadString, subscription.keys.p256dh, subscription.keys.auth);
        headers['Content-Type'] = 'application/octet-stream';
        headers['Content-Encoding'] = 'aes128gcm';
        headers['Content-Length'] = bodyBuffer.length;
      } else {
        headers['Content-Length'] = 0;
      }

      const client = endpointUrl.protocol === 'https:' ? https : http;
      const req = client.request(subscription.endpoint, {
        method: 'POST',
        headers: headers,
        timeout: 10000
      }, (res) => {
        let respData = '';
        res.on('data', chunk => respData += chunk);
        res.on('end', () => {
          // Google FCM returns 201 Created on success
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ success: true, statusCode: res.statusCode, endpoint: subscription.endpoint.slice(0, 35) + '...' });
          } else {
            resolve({ success: false, statusCode: res.statusCode, body: respData, endpoint: subscription.endpoint.slice(0, 35) + '...' });
          }
        });
      });

      req.on('timeout', () => {
        req.destroy();
        resolve({ success: false, error: 'Request timeout' });
      });

      req.on('error', (err) => {
        resolve({ success: false, error: err.message });
      });

      if (bodyBuffer) {
        req.write(bodyBuffer);
      }
      req.end();
    } catch (err) {
      resolve({ success: false, error: err.message });
    }
  });
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const title = data.title || "RCP IMPULSE '26 Alert";
      const body = data.body || "New update published on the live portal.";
      const icon = data.icon || "/assets/icon-192.png";
      const url = data.url || "/";

      let targets = [];

      // 1. Direct targets passed by caller
      if (Array.isArray(data.targets) && data.targets.length > 0) {
        targets = data.targets;
      } else if (data.subscription) {
        targets = [data.subscription];
      }

      // 2. Fallback: Fetch from push-subscribe endpoint if targets not passed
      if (targets.length === 0) {
        try {
          const host = req.headers.host || 'impulse26.vercel.app';
          const proto = host.includes('localhost') ? 'http' : 'https';
          const subRes = await fetch(`${proto}://${host}/api/push-subscribe`);
          const subData = await subRes.json();
          if (Array.isArray(subData.subscriptions) && subData.subscriptions.length > 0) {
            targets = subData.subscriptions;
          }
        } catch (e) {
          console.warn('Could not query push-subscribe:', e.message);
        }
      }

      if (targets.length === 0) {
        return res.status(200).json({
          status: 'warning',
          message: 'No subscribers registered yet. Please tap 🔔 on your phone to enable notifications first.',
          sent: 0
        });
      }

      const payload = {
        title: title,
        body: body,
        icon: icon,
        url: url,
        timestamp: Date.now()
      };

      const results = await Promise.all(targets.map(sub => sendSinglePush(sub, payload)));
      const sentCount = results.filter(r => r.success).length;

      return res.status(200).json({
        status: 'success',
        sent: sentCount,
        total: targets.length,
        results: results
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
