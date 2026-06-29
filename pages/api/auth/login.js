const bcrypt = require('bcryptjs');
const { users } = require('../../../data/db');

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password harus diisi' });
  }

  // ⚠️ SATU-SATUNYA CELAH: Tidak ada rate limiting
  // Tidak ada CAPTCHA, tidak ada akun lockout, tidak ada delay

  const user = users.find((u) => u.username.toLowerCase() === username.toLowerCase());

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ success: false, message: 'Username atau password salah' });
  }

  const token = Buffer.from(JSON.stringify({ id: user.id, t: Date.now(), r: Math.random().toString(36).slice(2) })).toString('base64');

  return res.status(200).json({
    success: true,
    message: 'Login berhasil',
    data: {
      token,
      user: { id: user.id, username: user.username, nama: user.nama, email: user.email, role: user.role },
    },
  });
}
