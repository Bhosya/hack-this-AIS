const { mahasiswa } = require('../../../data/db');

export default function handler(req, res) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { nim } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const student = mahasiswa.find((m) => m.nim === nim);

  if (!student) {
    return res.status(404).json({ success: false, message: 'Mahasiswa tidak ditemukan' });
  }

  return res.status(200).json({ success: true, data: student });
}
