import crypto from 'crypto';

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

export default async function handler(req, res) {
  try {
    const VAPID_PUBLIC_KEY = 'BPom_ehY5EsA1K6RXTv0BOsnvwNbQSaq4PRVyW7u7Sxwvm-oplsn6T9zqSLuOFtZijdE-JHpoh4cNM-Xi47bOeA';
    const VAPID_PRIVATE_KEY = 'NtN4GhapZJwiUDWudZO60SPk_SpJIrWUK8HLMWPQD64';

    function b64url(buf) {
      return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function base64UrlToBuffer(b64url) {
      let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return Buffer.from(b64, 'base64');
    }

    const privBytes = base64UrlToBuffer(VAPID_PRIVATE_KEY);
    const pubBytes = base64UrlToBuffer(VAPID_PUBLIC_KEY);
    const pkcs8Header = Buffer.from('308187020100301306072a8648ce3d020106082a8648ce3d030107046d306b0201010420', 'hex');
    const pubHeader = Buffer.from('a144034200', 'hex');
    const der = Buffer.concat([pkcs8Header, privBytes, pubHeader, pubBytes]);
    const privKey = crypto.createPrivateKey({ key: der, format: 'der', type: 'pkcs8' });

    const header = JSON.stringify({ typ: 'JWT', alg: 'ES256' });
    const payload = JSON.stringify({
      aud: 'https://fcm.googleapis.com',
      exp: Math.floor(Date.now() / 1000) + 12 * 3600,
      sub: 'mailto:principal@rathinamcollege.edu.in'
    });

    const signingInput = `${b64url(Buffer.from(header))}.${b64url(Buffer.from(payload))}`;
    
    // Sign and convert DER to raw 64 bytes
    const derSig = crypto.sign('SHA256', Buffer.from(signingInput), privKey);
    const rawSig = derToRaw(derSig);

    const jwt = `${signingInput}.${b64url(rawSig)}`;

    // Test with Google FCM
    let fcmStatus = null;
    let fcmBody = null;
    try {
      const fcmRes = await fetch('https://fcm.googleapis.com/fcm/send/fake-test-token', {
        method: 'POST',
        headers: {
          'Authorization': `vapid t=${jwt}, k=${VAPID_PUBLIC_KEY}`,
          'TTL': '60'
        }
      });
      fcmStatus = fcmRes.status;
      fcmBody = await fcmRes.text();
    } catch (e) {
      fcmBody = e.message;
    }

    return res.status(200).json({
      derSigLength: derSig.length,
      rawSigLength: rawSig.length,
      is64Bytes: rawSig.length === 64,
      fcmStatus: fcmStatus,
      fcmBody: fcmBody
    });
  } catch (err) {
    return res.status(500).json({ error: err.message, stack: err.stack });
  }
}
