// Vercel Serverless Function for /api/live-state
// This handles cross-device polling and sync on Vercel deployments

let cachedState = null;
let lastTimestamp = Date.now();

export default async function handler(req, res) {
  // Set CORS headers so all clients can read & write
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      cachedState = data;
      lastTimestamp = data.timestamp || Date.now();
      return res.status(200).json({ status: 'success', message: 'State updated', timestamp: lastTimestamp });
    } catch (err) {
      return res.status(400).json({ status: 'error', message: err.message });
    }
  }

  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    if (cachedState) {
      return res.status(200).json(cachedState);
    }
    // Return empty state fallback
    return res.status(200).json({
      state: {
        housesPoints: { brahmos: 0, prithvi: 0, trishul: 0, agni: 0 }
      },
      timestamp: 1
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
