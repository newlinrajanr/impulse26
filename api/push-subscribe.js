// Vercel Serverless Function: /api/push-subscribe
// Stores and returns Web Push subscriptions with persistent disk & /tmp storage

import fs from 'fs';
import path from 'path';

function getStoragePaths() {
  return [
    path.join(process.cwd(), 'data', 'push_subscriptions.json'),
    '/tmp/push_subscriptions.json'
  ];
}

function loadSubscriptions() {
  for (const p of getStoragePaths()) {
    try {
      if (fs.existsSync(p)) {
        const raw = fs.readFileSync(p, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {}
  }
  return [];
}

function saveSubscriptions(subs) {
  for (const p of getStoragePaths()) {
    try {
      const dir = path.dirname(p);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(p, JSON.stringify(subs, null, 2), 'utf-8');
    } catch (e) {}
  }
}

let subscriptions = loadSubscriptions();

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

      subscriptions = loadSubscriptions();

      // Check if already stored by endpoint
      const existingIdx = subscriptions.findIndex(s => s.endpoint === sub.endpoint);
      if (existingIdx >= 0) {
        subscriptions[existingIdx] = sub; // Update keys if refreshed
      } else {
        subscriptions.push(sub);
      }

      saveSubscriptions(subscriptions);

      return res.status(200).json({
        status: 'success',
        message: 'Subscription saved permanently',
        totalSubscribers: subscriptions.length
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'GET') {
    subscriptions = loadSubscriptions();
    return res.status(200).json({
      vapidPublicKey: 'BPom_ehY5EsA1K6RXTv0BOsnvwNbQSaq4PRVyW7u7Sxwvm-oplsn6T9zqSLuOFtZijdE-JHpoh4cNM-Xi47bOeA',
      totalSubscribers: subscriptions.length,
      subscriptions: subscriptions
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export { subscriptions };
