import crypto from 'crypto';

// Test endpoint to verify VAPID JWT generation on Vercel runtime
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
    
    // Check signature with ieee-p1363
    const sig = crypto.sign('SHA256', Buffer.from(signingInput), {
      key: privKey,
      dssSignature: 'ieee-p1363'
    });

    const jwt = `${signingInput}.${b64url(sig)}`;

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
      sigLength: sig.length,
      is64Bytes: sig.length === 64,
      fcmStatus: fcmStatus,
      fcmBody: fcmBody
    });
  } catch (err) {
    return res.status(500).json({ error: err.message, stack: err.stack });
  }
}
