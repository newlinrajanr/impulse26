// Vercel Serverless Function: /api/push-subscribe
// Stores and returns Web Push subscriptions for mobile phones and desktops

let subscriptions = [];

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
      const sub = data.subscription;
      if (!sub || !sub.endpoint) {
        return res.status(400).json({ error: 'Missing subscription endpoint' });
      }

      // Check if already stored by endpoint
      const existingIdx = subscriptions.findIndex(s => s.endpoint === sub.endpoint);
      if (existingIdx >= 0) {
        subscriptions[existingIdx] = sub; // Update keys if refreshed
      } else {
        subscriptions.push(sub);
      }

      return res.status(200).json({
        status: 'success',
        message: 'Subscription saved successfully',
        totalSubscribers: subscriptions.length
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      vapidPublicKey: 'BPom_ehY5EsA1K6RXTv0BOsnvwNbQSaq4PRVyW7u7Sxwvm-oplsn6T9zqSLuOFtZijdE-JHpoh4cNM-Xi47bOeA',
      totalSubscribers: subscriptions.length,
      subscriptions: subscriptions
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export { subscriptions };
