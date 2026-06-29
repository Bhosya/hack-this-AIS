import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, User, FileSpreadsheet, Search } from 'lucide-react';

export default function MahasiswaDetailPage() {
  const router = useRouter();
  const { nim } = router.query;
  const [student, setStudent] = useState(null);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('biodata');

  const authHeaders = () => ({ 'Authorization': `Bearer ${localStorage.getItem('kampusx_token')}`, 'Content-Type': 'application/json' });

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (!token) { router.replace('/login'); return; }
    if (nim) { fetchStudent(); fetchGrades(); }
  }, [router, nim]);

  const fetchStudent = async () => {
    try {
      const res = await fetch(`/api/mahasiswa/${nim}`, { headers: authHeaders() });
      const data = await res.json();
      if (data.success) setStudent(data.data);
    } catch (e) {}
  };

  const fetchGrades = async () => {
    try {
      const res = await fetch(`/api/nilai?nim=${nim}`, { headers: authHeaders() });
      const data = await res.json();
      if (data.success) setGrades(data.data);
    } catch (e) {} finally { setLoading(false); }
  };

  const calculateIpk = () => {
    if (grades.length === 0) return 0;
    const totalBobot = grades.reduce((sum, g) => sum + g.bobot * g.sks, 0);
    const totalSks = grades.reduce((sum, g) => sum + g.sks, 0);
    return totalSks ? (totalBobot / totalSks).toFixed(2) : 0;
  };

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-3" />
        <p className="text-slate-400 text-xs">Memuat data...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="card text-center py-12">
        <Search className="w-10 h-10 mx-auto mb-3 text-slate-500" />
        <h3 className="text-lg font-bold text-slate-205 mb-1">Mahasiswa Tidak Ditemukan</h3>
        <p className="text-slate-400 text-xs mb-4">NIM: {nim}</p>
        <button onClick={() => router.back()} className="btn-primary text-xs">Kembali</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button onClick={() => router.push('/mahasiswa')} className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Data Mahasiswa</span>
      </button>

      {/* Header Profile card */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-650 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
            <span className="text-white font-extrabold text-3xl">{student.nama?.charAt(0) || '?'}</span>
          </div>
          <div className="flex-1 w-full">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-105">{student.nama}</h2>
                <p className="text-xs text-slate-400 mt-1">{student.nim} • {student.program_studi}</p>
              </div>
              <span className={`status-badge text-[10px] py-0.5 px-2.5 font-bold ${student.status === 'Aktif' ? 'status-aktif' : 'status-cuti'}`}>{student.status}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 border-t border-slate-800/40 pt-4">
              <div><p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">IPK</p><p className="text-base font-bold text-indigo-400 mt-0.5">{calculateIpk()}</p></div>
              <div><p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">SKS Total</p><p className="text-base font-bold text-slate-300 mt-0.5">{grades.reduce((s, g) => s + g.sks, 0)}</p></div>
              <div><p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Angkatan</p><p className="text-base font-bold text-slate-300 mt-0.5">{student.angkatan}</p></div>
              <div><p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Fakultas</p><p className="text-xs font-bold text-slate-300 mt-1">{student.fakultas}</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 bg-slate-900/60 p-1.5 rounded-xl w-fit border border-slate-850">
        {[
          { id: 'biodata', label: 'Biodata', icon: User },
          { id: 'nilai', label: 'Nilai', icon: FileSpreadsheet }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${isActive ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 shadow-inner' : 'text-slate-400 hover:text-slate-205'}`}>
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'biodata' && (
        <div className="card">
          <h3 className="text-xs font-bold text-slate-205 mb-4 uppercase tracking-wider">Biodata Mahasiswa</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'NIM', value: student.nim },
              { label: 'Nama Lengkap', value: student.nama },
              { label: 'Tempat, Tanggal Lahir', value: `${student.tempat_lahir}, ${student.tanggal_lahir}` },
              { label: 'Jenis Kelamin', value: student.jenis_kelamin },
              { label: 'Agama', value: student.agama },
              { label: 'Alamat', value: student.alamat },
              { label: 'No. HP', value: student.no_hp },
              { label: 'Email', value: student.email },
              { label: 'Program Studi', value: student.program_studi },
              { label: 'Fakultas', value: student.fakultas },
              { label: 'Angkatan', value: student.angkatan },
              { label: 'Wali Dosen', value: student.wali_dosen },
              { label: 'Status', value: student.status },
            ].map((item, i) => (
              <div key={i} className="p-3 bg-slate-900/30 border border-slate-800/40 rounded-xl">
                <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wide">{item.label}</p>
                <p className="text-xs font-semibold text-slate-300">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'nilai' && (
        <div className="card !p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-850 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-205 uppercase tracking-wider">Nilai Akademik</h3>
            <span className="text-xs text-slate-400">IPK: <strong className="text-indigo-400">{calculateIpk()}</strong></span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800/60">
              <thead><tr>{['Semester', 'Kode MK', 'Mata Kuliah', 'SKS', 'Nilai', 'Bobot'].map((h, i) => (<th key={i} className="table-header">{h}</th>))}</tr></thead>
              <tbody className="divide-y divide-slate-800/40">
                {grades.map((g, i) => (
                  <tr key={i} className="hover:bg-slate-850/20">
                    <td className="table-cell text-[11px] text-slate-400 font-mono">{g.semester}</td>
                    <td className="table-cell font-mono text-[11px] text-slate-400">{g.kode_mk}</td>
                    <td className="table-cell font-semibold text-slate-200 text-xs">{g.nama_mk}</td>
                    <td className="table-cell text-xs">{g.sks}</td>
                    <td className="table-cell text-xs"><span className={`font-bold ${g.nilai === 'A' || g.nilai === 'A-' ? 'text-emerald-400' : g.nilai === 'B+' || g.nilai === 'B' || g.nilai === 'B-' ? 'text-indigo-400' : 'text-amber-400'}`}>{g.nilai}</span></td>
                    <td className="table-cell text-xs">{g.bobot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
