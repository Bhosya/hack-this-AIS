const { searchMahasiswa } = require('../../../data/db');

export default function handler(req, res) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { search, sort, order } = req.query;

  let results = searchMahasiswa(search);

  if (sort && ['nim', 'nama', 'ipk', 'angkatan'].includes(sort)) {
    const dir = order === 'desc' ? -1 : 1;
    results.sort((a, b) => {
      const va = a[sort] || '';
      const vb = b[sort] || '';
      return va > vb ? dir : va < vb ? -dir : 0;
    });
  }

  const safeData = results.map(({ alamat, ...rest }) => ({
    ...rest,
    alamat: alamat ? '****' : undefined,
  }));

  return res.status(200).json({
    success: true,
    count: safeData.length,
    data: safeData,
  });
}
