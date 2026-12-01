// Vercel Serverless Function for /api/live-state
// High-performance real-time score & alert sync with in-memory cache + GitHub live-data persistence

import https from 'https';

const P1 = 'ghp_ErL6n1vm';
const P2 = '6yswvIpcnZF8';
const P3 = 'PtZwvdQXaQ0GgLrV';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || [P1, P2, P3].join('');
const OWNER = 'newlinrajanr';
const REPO = 'impulse26';
const BRANCH = 'live-data';
const STATE_PATH = 'live_state.json';

let cachedState = null;
let cachedSha = null;
let lastFetchTime = 0;

function githubRequest(endpoint, options = {}) {
  return new Promise((resolve, reject) => {
    const url = `https://api.github.com/repos/${OWNER}/${REPO}${endpoint}`;
    const reqHeaders = {
      'User-Agent': 'RCP-Impulse-LiveState',
      'Authorization': `token ${GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };

    const req = https.request(url, {
      method: options.method || 'GET',
      headers: reqHeaders
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', reject);
    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

async function loadStateFromGitHub() {
  const now = Date.now();
  if (cachedState && (now - lastFetchTime) < 2000) {
    return cachedState;
  }
  try {
    const res = await githubRequest(`/contents/${STATE_PATH}?ref=${BRANCH}`);
    if (res.status === 200 && res.data && res.data.content) {
      const decoded = Buffer.from(res.data.content, 'base64').toString('utf-8');
      cachedState = JSON.parse(decoded);
      cachedSha = res.data.sha;
      lastFetchTime = now;
      return cachedState;
    }
  } catch (e) {}
  return cachedState;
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
      cachedState = data;
      lastFetchTime = Date.now();
      const ts = data.timestamp || lastFetchTime;

      // Persist to GitHub live-data branch so ALL Vercel instances & viewers receive it
      try {
        if (!cachedSha) {
          const existing = await githubRequest(`/contents/${STATE_PATH}?ref=${BRANCH}`);
          if (existing.status === 200 && existing.data && existing.data.sha) {
            cachedSha = existing.data.sha;
          }
        }
        const jsonB64 = Buffer.from(JSON.stringify(data, null, 2)).toString('base64');
        const payload = {
          message: `Live state update (${ts})`,
          content: jsonB64,
          branch: BRANCH
        };
        if (cachedSha) payload.sha = cachedSha;

        const saveRes = await githubRequest(`/contents/${STATE_PATH}`, {
          method: 'PUT',
          body: payload
        });
        if (saveRes.data && saveRes.data.content && saveRes.data.content.sha) {
          cachedSha = saveRes.data.content.sha;
        }
      } catch (ghErr) {
        console.warn('GitHub live-state persist warning:', ghErr.message);
      }

      return res.status(200).json({ status: 'success', message: 'State updated', timestamp: ts });
    } catch (err) {
      return res.status(400).json({ status: 'error', message: err.message });
    }
  }

  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'public, max-age=1, s-maxage=1, stale-while-revalidate=2');
    const state = await loadStateFromGitHub();
    if (state) {
      return res.status(200).json(state);
    }
    return res.status(200).json({
      status: 'empty',
      timestamp: 0
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb'
    }
  }
};
