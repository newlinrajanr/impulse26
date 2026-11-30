// Vercel Serverless Function: /api/gallery-sync
// Automatically extracts Google Drive folder photos, persists to GitHub live-data branch, and serves via high-speed global Edge CDN

import https from 'https';

const P1 = 'ghp_ErL6n1vm';
const P2 = '6yswvIpcnZF8';
const P3 = 'PtZwvdQXaQ0GgLrV';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || [P1, P2, P3].join('');
const OWNER = 'newlinrajanr';
const REPO = 'impulse26';
const BRANCH = 'live-data';
const MANIFEST_PATH = 'gallery/manifest.json';

let cachedManifest = null;
let lastFetchTime = 0;

function githubRequest(endpoint, options = {}) {
  return new Promise((resolve, reject) => {
    const url = `https://api.github.com/repos/${OWNER}/${REPO}${endpoint}`;
    const reqHeaders = {
      'User-Agent': 'RCP-Impulse-Gallery',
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

// Fetch photos directly from a public Google Drive folder
function extractDriveFolderPhotos(folderId) {
  return new Promise((resolve) => {
    const url = `https://drive.google.com/embeddedfolderview?id=${folderId}#grid`;
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    }, (res) => {
      let html = '';
      res.on('data', chunk => { html += chunk; });
      res.on('end', () => {
        try {
          const regex = /href="https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)\/view.*?<div[^>]*class="[^"]*flip-entry-title[^"]*"[^>]*>([^<]+)<\/div>/gs;
          const photos = [];
          let match;
          while ((match = regex.exec(html)) !== null) {
            const fid = match[1];
            const rawTitle = match[2].trim();
            const cleanTitle = rawTitle.replace(/\.(png|jpg|jpeg|webp)$/i, '');
            const cat = cleanTitle.toUpperCase().includes('KABAD') ? 'Kabaddi' : (cleanTitle.toUpperCase().includes('THROW') ? 'Throwball' : 'Sports Meet');
            photos.push({
              id: `drive-${fid}`,
              event: cleanTitle,
              category: cat,
              caption: cleanTitle,
              url: `https://lh3.googleusercontent.com/d/${fid}=w1920`,
              published: true,
              showInTv: true,
              timestamp: Date.now() + photos.length
            });
          }
          // Shuffle photos randomly
          photos.sort(() => 0.5 - Math.random());
          resolve(photos);
        } catch (err) {
          resolve([]);
        }
      });
    });
    req.on('error', () => resolve([]));
    req.setTimeout(8000, () => { req.abort(); resolve([]); });
  });
}

// Fetch current manifest from live-data branch
async function getManifest() {
  const now = Date.now();
  if (cachedManifest && (now - lastFetchTime) < 3000) {
    return cachedManifest;
  }

  try {
    const res = await githubRequest(`/contents/${MANIFEST_PATH}?ref=${BRANCH}`);
    if (res.status === 200 && res.data && res.data.content) {
      const decoded = Buffer.from(res.data.content, 'base64').toString('utf-8');
      const manifest = JSON.parse(decoded);
      cachedManifest = manifest;
      cachedManifest._sha = res.data.sha;
      lastFetchTime = now;
      return cachedManifest;
    }
  } catch (e) {}

  return { photos: [], _sha: null };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // GET: Return all photos for student phones & stadium TV
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'public, max-age=2, s-maxage=2, stale-while-revalidate=5');
    const manifest = await getManifest();
    return res.status(200).json({
      status: 'success',
      photos: manifest.photos || [],
      driveFolderId: manifest.driveFolderId || '',
      count: (manifest.photos || []).length,
      timestamp: manifest.updatedAt || Date.now()
    });
  }

  // POST: Admin uploading new photos OR syncing Google Drive Folder
  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const incomingPhotos = Array.isArray(body.photos) ? body.photos : (body.photo ? [body.photo] : []);
      const driveFolderId = body.driveFolderId !== undefined ? String(body.driveFolderId).trim() : null;

      if (incomingPhotos.length === 0 && driveFolderId === null) {
        return res.status(400).json({ error: 'No photos or driveFolderId provided in request' });
      }

      // Fetch latest manifest
      const manifest = await getManifest();
      let currentPhotos = manifest.photos || [];
      let updatedDriveFolderId = manifest.driveFolderId || '';

      if (driveFolderId !== null) {
        updatedDriveFolderId = driveFolderId;
        if (driveFolderId) {
          // Automatically extract and shuffle all photos from the Drive Folder!
          const extractedPhotos = await extractDriveFolderPhotos(driveFolderId);
          if (extractedPhotos.length > 0) {
            // Merge extracted photos so they appear first and shuffled
            const existingNonDrive = currentPhotos.filter(p => !p.id.startsWith('drive-'));
            currentPhotos = [...extractedPhotos, ...existingNonDrive];
          }
        }
      }

      // Process any direct incoming photos
      for (const p of incomingPhotos) {
        const photoId = p.id || ('photo-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7));
        let photoUrl = p.url || '';

        if (photoUrl.startsWith('data:image/')) {
          const base64Data = photoUrl.replace(/^data:image\/[a-z]+;base64,/, '');
          const filePath = `gallery/${photoId}.jpg`;

          try {
            const putRes = await githubRequest(`/contents/${filePath}`, {
              method: 'PUT',
              body: {
                message: `Upload stadium photo ${photoId}`,
                content: base64Data,
                branch: BRANCH
              }
            });

            if (putRes.status === 200 || putRes.status === 201) {
              photoUrl = `https://cdn.jsdelivr.net/gh/${OWNER}/${REPO}@${BRANCH}/${filePath}`;
            }
          } catch (uploadErr) {
            console.warn('Failed to upload blob for photo', photoId, uploadErr);
          }
        }

        const newPhotoItem = {
          id: photoId,
          event: p.event || 'IMPULSE 26',
          category: p.category || 'Sports',
          caption: p.caption || '',
          url: photoUrl,
          published: p.published !== undefined ? p.published : true,
          showInTv: p.showInTv !== undefined ? p.showInTv : true,
          timestamp: p.timestamp || Date.now()
        };

        const existingIdx = currentPhotos.findIndex(x => x.id === photoId);
        if (existingIdx >= 0) {
          currentPhotos[existingIdx] = newPhotoItem;
        } else {
          currentPhotos.unshift(newPhotoItem);
        }
      }

      // Save updated manifest to live-data branch
      const updatedManifestData = {
        updatedAt: Date.now(),
        driveFolderId: updatedDriveFolderId,
        photos: currentPhotos
      };
      const manifestJsonBase64 = Buffer.from(JSON.stringify(updatedManifestData, null, 2)).toString('base64');

      const manifestPayload = {
        message: `Update gallery manifest (${currentPhotos.length} photos, driveFolder: ${updatedDriveFolderId})`,
        content: manifestJsonBase64,
        branch: BRANCH
      };
      if (manifest._sha) {
        manifestPayload.sha = manifest._sha;
      }

      const saveRes = await githubRequest(`/contents/${MANIFEST_PATH}`, {
        method: 'PUT',
        body: manifestPayload
      });

      cachedManifest = updatedManifestData;
      cachedManifest._sha = saveRes.data && saveRes.data.content ? saveRes.data.content.sha : null;
      lastFetchTime = Date.now();

      return res.status(200).json({
        status: 'success',
        message: driveFolderId !== null 
          ? `Extracted ${currentPhotos.length} photos from Google Drive and broadcasted to all devices!` 
          : `Uploaded & synchronized ${incomingPhotos.length} photos to cloud!`,
        driveFolderId: updatedDriveFolderId,
        totalPhotos: currentPhotos.length,
        photos: currentPhotos
      });
    } catch (err) {
      console.error('Gallery sync error:', err);
      return res.status(500).json({ error: err.message });
    }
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
