// Vercel Serverless Function: /api/devices
// Tracks anonymous device installations, active heartbeats, hardware platforms, and device brands (Samsung, Vivo, Moto, etc.)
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

  // POST: Client registers or sends heartbeat with detected hardware brand
  if (req.method === 'POST') {
    try {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const deviceId = data.deviceId || 'DEV-' + Math.random().toString(36).substr(2, 6).toUpperCase();
      const platform = (data.platform || '').toLowerCase();
      const userAgent = (data.userAgent || '').toLowerCase();
      const isInstalled = !!data.isInstalled;
      const isPushActive = !!data.isPushActive;
      const brand = data.brand || 'Device';
      const fullLabel = data.fullLabel || (brand + ' ' + (data.model || ''));

      // Determine OS category
      let category = data.category || 'Desktop';
      if (platform.includes('android') || userAgent.includes('android')) {
        category = 'Android';
      } else if (platform.includes('iphone') || platform.includes('ipad') || platform.includes('ipod') || userAgent.includes('iphone') || userAgent.includes('ios')) {
        category = 'iPhone';
      } else if (userAgent.includes('teachmint') || userAgent.includes('smart-tv') || userAgent.includes('tv') || platform.includes('teachmint')) {
        category = 'Smart TV';
      } else if (platform.includes('win') || platform.includes('mac') || platform.includes('linux') || userAgent.includes('windows') || userAgent.includes('macintosh')) {
        category = 'Desktop';
      }

      const existing = deviceStore[deviceId] || {};

      deviceStore[deviceId] = {
        deviceId: deviceId,
        category: category,
        brand: brand,
        fullLabel: fullLabel,
        platform: data.platform || '',
        isInstalled: isInstalled || existing.isInstalled || false,
        isPushActive: isPushActive || existing.isPushActive || false,
        firstSeen: existing.firstSeen || now,
        lastActive: now
      };

      return res.status(200).json({
        status: 'success',
        deviceId: deviceId,
        category: category,
        brand: brand
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // GET: Admin requests device statistics with brands
  if (req.method === 'GET') {
    const devices = Object.values(deviceStore);
    
    // Count active in last 15 minutes
    const fifteenMinsAgo = now - 15 * 60 * 1000;
    const activeOnline = devices.filter(d => d.lastActive >= fifteenMinsAgo).length;

    // Breakdown by category
    const breakdown = {
      android: devices.filter(d => d.category === 'Android').length,
      iphone: devices.filter(d => d.category === 'iPhone').length,
      desktop: devices.filter(d => d.category === 'Desktop').length,
      smartTv: devices.filter(d => d.category === 'Smart TV').length
    };

    const totalInstalled = devices.filter(d => d.isInstalled).length;
    const totalPushActive = devices.filter(d => d.isPushActive).length;

    // Recent devices with brand labels
    const recentDevices = devices
      .sort((a, b) => b.lastActive - a.lastActive)
      .slice(0, 10)
      .map(d => ({
        id: d.deviceId.slice(0, 8),
        category: d.category,
        brand: d.brand || d.category,
        fullLabel: d.fullLabel || `${d.category}`,
        isInstalled: d.isInstalled,
        isPushActive: d.isPushActive,
        lastActive: d.lastActive
      }));

    return res.status(200).json({
      status: 'success',
      totalDevices: devices.length,
      totalInstalled: totalInstalled,
      activeOnline: activeOnline,
      totalPushActive: totalPushActive,
      breakdown: breakdown,
      recent: recentDevices
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
