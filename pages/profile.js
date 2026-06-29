import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { User, Mail, Key, Save } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('kampusx_user');
    if (!stored) { router.replace('/login'); return; }
    setUser(JSON.parse(stored));
    setLoading(false);
  }, [router]);

  if (loading || !user) return null;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Profile Card */}
      <div className="card text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-550/20">
            <span className="text-white font-bold text-4xl">{user.nama?.charAt(0) || '?'}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-100">{user.nama}</h2>
            <p className="text-sm text-slate-400 font-medium mt-1">{user.email}</p>
            <div className="flex items-center gap-2.5 mt-3 justify-center sm:justify-start">
              <span className="status-badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 capitalize text-[10px] py-0.5 px-2.5 font-bold">{user.role}</span>
              <span className="text-[10px] text-slate-500 font-mono">ID: {user.id}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="card">
        <h3 className="text-xs font-bold text-slate-200 mb-4 tracking-wide uppercase">Informasi Pribadi</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Nama Lengkap', value: user.nama },
            { label: 'Username', value: user.username },
            { label: 'Email', value: user.email },
            { label: 'Role', value: user.role.charAt(0).toUpperCase() + user.role.slice(1) },
          ].map((item, i) => (
            <div key={i} className="p-3.5 bg-slate-900/35 border border-slate-800/40 rounded-xl">
              <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wide">{item.label}</p>
              <p className="text-xs font-semibold text-slate-355">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Account Settings */}
      <div className="card">
        <h3 className="text-xs font-bold text-slate-200 mb-4 tracking-wide uppercase">Pengaturan Akun</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-2">Email Baru</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-500 w-4 h-4" />
              <input type="email" className="input-field pl-11 text-xs" placeholder="Masukkan email baru" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-2">Password Baru</label>
            <div className="relative">
              <Key className="absolute left-4 top-3.5 text-slate-500 w-4 h-4" />
              <input type="password" className="input-field pl-11 text-xs" placeholder="Masukkan password baru" />
            </div>
          </div>
          <button className="btn-primary text-xs flex items-center gap-1.5 py-3 shadow-md shadow-indigo-650/10">
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
