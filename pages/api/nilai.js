const { nilai } = require('../../data/db');

export default function handler(req, res) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { nim, search } = req.query;

  let results = [...nilai];

  if (nim) results = results.filter((n) => n.nim === nim);
  if (search) {
    const q = search.toLowerCase();
    results = results.filter((n) => n.nama_mk.toLowerCase().includes(q) || n.kode_mk.toLowerCase().includes(q));
  }

  return res.status(200).json({ success: true, count: results.length, data: results });
}
