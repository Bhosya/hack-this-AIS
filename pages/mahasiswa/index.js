import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Table from '../../components/Table';
import { Search, ArrowUp, ArrowDown } from 'lucide-react';

export default function MahasiswaPage() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('nim');
  const [sortOrder, setSortOrder] = useState('asc');

  const authHeaders = () => ({ 'Authorization': `Bearer ${localStorage.getItem('kampusx_token')}`, 'Content-Type': 'application/json' });

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (!token) { router.replace('/login'); return; }
    const stored = localStorage.getItem('kampusx_user');
    if (stored) {
      const user = JSON.parse(stored);
      if (user.role === 'mahasiswa') {
        router.replace('/dashboard');
        return;
      }
    }
    fetchData();
  }, [router, search, sortField, sortOrder]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      params.set('sort', sortField);
      params.set('order', sortOrder);
      const res = await fetch(`/api/mahasiswa?${params.toString()}`, { headers: authHeaders() });
      const result = await res.json();
      if (result.success) setData(result.data);
    } catch (e) {} finally { setLoading(false); }
  };

  const headers = ['NIM', 'Nama', 'Jenis Kelamin', 'Program Studi', 'Fakultas', 'Angkatan', 'IPK', 'Status', 'Aksi'];

  const renderRow = (row, i) => (
    <tr key={row.nim} className="hover:bg-slate-800/25 transition-colors">
      <td className="table-cell font-mono text-[11px] text-slate-400">{row.nim}</td>
      <td className="table-cell font-semibold text-slate-200 text-xs">{row.nama}</td>
      <td className="table-cell text-xs">{row.jenis_kelamin}</td>
      <td className="table-cell text-xs text-slate-350">{row.program_studi}</td>
      <td className="table-cell text-[11px] text-slate-400">{row.fakultas}</td>
      <td className="table-cell text-xs">{row.angkatan}</td>
      <td className="table-cell font-bold text-slate-100 text-xs">{row.ipk}</td>
      <td className="table-cell">
        <span className={`status-badge text-[10px] py-0.5 px-2.5 font-bold ${row.status === 'Aktif' ? 'status-aktif' : 'status-cuti'}`}>
          {row.status}
        </span>
      </td>
      <td className="table-cell text-xs">
        <button onClick={() => router.push(`/mahasiswa/${row.nim}`)} className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors">Detail</button>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Data Mahasiswa</h2>
          <p className="text-[10px] text-slate-400 mt-0.5">Data mahasiswa aktif Kampus X</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <input type="text" placeholder="Cari mahasiswa (NIM, nama)..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-11 text-xs" />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
        </div>
        <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="input-field text-xs w-40 bg-slate-900/65">
          <option value="nim" className="bg-slate-900 text-slate-300">Urut: NIM</option>
          <option value="nama" className="bg-slate-900 text-slate-300">Urut: Nama</option>
          <option value="ipk" className="bg-slate-900 text-slate-300">Urut: IPK</option>
          <option value="angkatan" className="bg-slate-900 text-slate-300">Urut: Angkatan</option>
        </select>
        <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} className="input-field text-xs w-36 flex items-center justify-center gap-1.5 bg-slate-900/65">
          {sortOrder === 'asc' ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />}
          <span>{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
        </button>
      </div>

      {loading ? (
        <div className="card text-center py-12">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-3" />
          <p className="text-slate-400 text-xs">Memuat data...</p>
        </div>
      ) : (
        <Table headers={headers} data={data} renderRow={renderRow} />
      )}
    </div>
  );
}
