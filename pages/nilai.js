import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Table from '../components/Table';
import { Search, Filter } from 'lucide-react';

export default function NilaiPage() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNim, setSelectedNim] = useState('');
  const [search, setSearch] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (!token) { router.replace('/login'); return; }
    const stored = localStorage.getItem('kampusx_user');
    if (stored) setUser(JSON.parse(stored));
    fetchStudents();
  }, [router]);

  const getToken = () => localStorage.getItem('kampusx_token');
  const authHeaders = () => ({ 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' });

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/mahasiswa', { headers: authHeaders() });
      const result = await res.json();
      if (result.success) setStudents(result.data);
      fetchGrades();
    } catch (e) { fetchGrades(); }
  };

  const fetchGrades = async (nim = '') => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      // Mahasiswa hanya lihat nilainya sendiri
      if (user?.role === 'mahasiswa') {
        const mhs = students.find((s) => s.email === user.email);
        if (mhs) params.set('nim', mhs.nim);
      } else if (nim) {
        params.set('nim', nim);
      }

      if (search) params.set('search', search);
      const res = await fetch(`/api/nilai?${params.toString()}`, { headers: authHeaders() });
      const result = await res.json();
      if (result.success) setData(result.data);
    } catch (e) {} finally { setLoading(false); }
  };

  const handleFilter = () => fetchGrades(selectedNim);

  const headers = ['NIM', 'Semester', 'Kode MK', 'Mata Kuliah', 'SKS', 'Nilai', 'Bobot'];

  const renderRow = (row, i) => (
    <tr key={i} className="hover:bg-slate-800/25 transition-colors">
      <td className="table-cell font-mono text-[11px] text-slate-400">{row.nim}</td>
      <td className="table-cell text-[11px] text-slate-400">{row.semester}</td>
      <td className="table-cell font-mono text-[11px] text-slate-400">{row.kode_mk}</td>
      <td className="table-cell font-semibold text-slate-200 text-xs">{row.nama_mk}</td>
      <td className="table-cell text-xs">{row.sks}</td>
      <td className="table-cell text-xs">
        <span className={`font-bold ${row.nilai === 'A' || row.nilai === 'A-' ? 'text-emerald-400' : row.nilai === 'B+' || row.nilai === 'B' || row.nilai === 'B-' ? 'text-indigo-400' : 'text-amber-400'}`}>{row.nilai}</span>
      </td>
      <td className="table-cell text-xs">{row.bobot}</td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-100">Nilai Akademik</h2>
        <p className="text-[10px] text-slate-400 mt-0.5">Data nilai dan transkrip akademik mahasiswa</p>
      </div>

      <div className="card !p-5">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          {user?.role !== 'mahasiswa' && (
            <div className="flex-1 w-full">
              <label className="block text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Filter Mahasiswa</label>
              <select value={selectedNim} onChange={(e) => setSelectedNim(e.target.value)} className="input-field text-xs bg-slate-900/65">
                <option value="" className="bg-slate-900 text-slate-300">Semua Mahasiswa</option>
                {students.map((s) => (<option key={s.nim} value={s.nim} className="bg-slate-900 text-slate-300">{s.nim} - {s.nama}</option>))}
              </select>
            </div>
          )}
          <div className="flex-1 w-full">
            <label className="block text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Cari Mata Kuliah</label>
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari mata kuliah..." className="input-field pl-11 text-xs" />
            </div>
          </div>
          <button onClick={handleFilter} className="btn-primary text-xs flex items-center gap-1.5 py-3 h-[46px] w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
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
