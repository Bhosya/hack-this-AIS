import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { 
  GraduationCap, 
  Users, 
  UserCheck, 
  BookOpen, 
  TrendingUp, 
  CalendarDays, 
  FileSpreadsheet, 
  User,
  Clock
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ totalMahasiswa: 0, totalDosen: 0, totalProdi: 0, rataIpk: 0 });

  const authHeaders = () => ({ 'Authorization': `Bearer ${localStorage.getItem('kampusx_token')}`, 'Content-Type': 'application/json' });

  useEffect(() => {
    const stored = localStorage.getItem('kampusx_user');
    if (!stored) { router.replace('/login'); return; }
    setUser(JSON.parse(stored));
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/mahasiswa', { headers: authHeaders() });
      const data = await res.json();
      if (data.success) {
        const ipks = data.data.map((m) => m.ipk);
        const avgIpk = ipks.length ? (ipks.reduce((a, b) => a + b, 0) / ipks.length).toFixed(2) : 0;
        setStats({ totalMahasiswa: data.count, totalDosen: 12, totalProdi: 2, rataIpk: avgIpk });
      }
    } catch (e) {}
  };

  const statCards = [
    { label: 'Total Mahasiswa', value: stats.totalMahasiswa, icon: Users, color: 'bg-indigo-500/10 border-indigo-500/20', textColor: 'text-indigo-400' },
    { label: 'Total Dosen', value: stats.totalDosen, icon: UserCheck, color: 'bg-emerald-500/10 border-emerald-500/20', textColor: 'text-emerald-400' },
    { label: 'Program Studi', value: stats.totalProdi, icon: BookOpen, color: 'bg-purple-500/10 border-purple-500/20', textColor: 'text-purple-400' },
    { label: 'Rata-rata IPK', value: stats.rataIpk, icon: TrendingUp, color: 'bg-amber-500/10 border-amber-500/20', textColor: 'text-amber-400' },
  ];

  if (!user) return null;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-academic-light rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 opacity-50" />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <h2 className="text-xl font-bold mb-1.5 flex items-center gap-2">
              Selamat datang, {user.nama?.split(' ')[0] || 'User'}!
            </h2>
            <p className="text-indigo-100/80 text-xs max-w-xl leading-relaxed">
              {user.role === 'admin' ? 'Anda masuk sebagai Administrator. Kelola seluruh data akademik di sini.' :
               user.role === 'dosen' ? 'Anda masuk sebagai Dosen. Pantau perkembangan akademik mahasiswa.' :
               'Anda masuk sebagai Mahasiswa. Lihat nilai dan jadwal kuliah Anda.'}
            </p>
          </div>
          <GraduationCap className="hidden sm:block w-16 h-16 text-white/20" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className={`card border ${card.color} !p-5`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-semibold">{card.label}</p>
                  <p className={`text-2xl font-bold mt-1.5 ${card.textColor}`}>{card.value}</p>
                </div>
                <div className={`p-2.5 rounded-xl ${card.color} border-0`}>
                  <Icon className={`w-5 h-5 ${card.textColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions & Calendar grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Access */}
        <div className="card">
          <h3 className="text-sm font-bold text-slate-200 mb-4 tracking-wide uppercase">Akses Cepat</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              ...(user.role !== 'mahasiswa' ? [{ label: 'Data Mahasiswa', icon: GraduationCap, href: '/mahasiswa', color: 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20' }] : []),
              { label: 'Nilai Akademik', icon: FileSpreadsheet, href: '/nilai', color: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' },
              { label: 'Jadwal Kuliah', icon: CalendarDays, href: '/jadwal', color: 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/20' },
              { label: 'Profil Saya', icon: User, href: '/profile', color: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} onClick={() => router.push(item.href)}
                  className={`p-4 rounded-2xl border ${item.color} transition-all text-left flex flex-col justify-between h-28 hover:-translate-y-0.5`}>
                  <Icon className="w-6 h-6" />
                  <span className="text-xs font-bold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Academic Calendar */}
        <div className="card">
          <h3 className="text-sm font-bold text-slate-200 mb-4 tracking-wide uppercase">Kalender Akademik</h3>
          <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
            {[
              { event: 'Pendaftaran KRS', date: '1-10 Agustus 2024', status: 'Selesai' },
              { event: 'Awal Kuliah', date: '15 Agustus 2024', status: 'Berjalan' },
              { event: 'UTS', date: '7-12 Oktober 2024', status: 'Akan Datang' },
              { event: 'UAS', date: '9-14 Desember 2024', status: 'Akan Datang' },
              { event: 'Libur Semester', date: '22 Des 2024 - 4 Jan 2025', status: 'Akan Datang' },
            ].map((item, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-slate-800/40 bg-slate-900/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-800 rounded-xl">
                    <Clock className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">{item.event}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{item.date}</p>
                  </div>
                </div>
                <span className={`status-badge text-[10px] py-0.5 px-2 border ${
                  item.status === 'Selesai' ? 'bg-slate-800/50 text-slate-400 border-slate-700/50' : 
                  item.status === 'Berjalan' ? 'status-aktif' : 
                  'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                }`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
