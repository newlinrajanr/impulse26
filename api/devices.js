// Vercel Serverless Function: /api/devices
// Tracks anonymous device installations, active heartbeats, and hardware platforms
// 100% private: no personal data, no phone numbers, no tracking cookies

let deviceStore = {};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const now = Date.now();

  // POST: Client registers or sends heartbeat
  if (req.method === 'POST') {
    try {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const deviceId = data.deviceId || 'DEV-' + Math.random().toString(36).substr(2, 8).toUpperCase();
      const platform = data.platform || 'Unknown';
      const isInstalled = !!data.isInstalled;
      const isPushActive = !!data.isPushActive;
      const userAgent = data.userAgent || '';

      // Determine OS category
      let category = 'Other';
      if (/android/i.test(platform) || /android/i.test(userAgent)) {
        category = 'Android';
      } else if (/iphone|ipad|ipod|ios/i.test(platform) || /iphone|ipad|ipod|ios/i.test(userAgent)) {
        category = 'iPhone';
      } else if (/teachmint|smart-tv|tv/i.test(userAgent) || /teachmint/i.test(platform)) {
        category = 'Smart TV';
      } else if (/windows|mac|linux/i.test(userAgent)) {
        category = 'Desktop';
      }

      const existing = deviceStore[deviceId] || {};

      deviceStore[deviceId] = {
        deviceId: deviceId,
        category: category,
        platform: platform,
        isInstalled: isInstalled || existing.isInstalled || false,
        isPushActive: isPushActive || existing.isPushActive || false,
        firstSeen: existing.firstSeen || now,
        lastActive: now
      };

      return res.status(200).json({
        status: 'success',
        deviceId: deviceId
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // GET: Admin requests device statistics
  if (req.method === 'GET') {
    const devices = Object.values(deviceStore);
    
    // Count active in last 10 minutes
    const tenMinsAgo = now - 10 * 60 * 1000;
    const activeOnline = devices.filter(d => d.lastActive >= tenMinsAgo).length;

    // Breakdown by category
    const breakdown = {
      android: devices.filter(d => d.category === 'Android').length,
      iphone: devices.filter(d => d.category === 'iPhone').length,
      desktop: devices.filter(d => d.category === 'Desktop').length,
      smartTv: devices.filter(d => d.category === 'Smart TV').length,
      other: devices.filter(d => d.category === 'Other').length
    };

    const totalInstalled = devices.filter(d => d.isInstalled).length;
    const totalPushActive = devices.filter(d => d.isPushActive).length;

    // Recent 10 devices
    const recentDevices = devices
      .sort((a, b) => b.lastActive - a.lastActive)
      .slice(0, 10)
      .map(d => ({
        id: d.deviceId.slice(0, 8),
        category: d.category,
        isInstalled: d.isInstalled,
        isPushActive: d.isPushActive,
        lastActive: d.lastActive
      }));

    return res.status(200).json({
      status: 'success',
      totalDevices: devices.length,
      totalInstalled: Math.max(totalInstalled, devices.length > 0 ? 1 : 0),
      activeOnline: Math.max(activeOnline, devices.length > 0 ? 1 : 0),
      totalPushActive: totalPushActive,
      breakdown: breakdown,
      recent: recentDevices
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
