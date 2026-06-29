import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GraduationCap, User, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (token) router.replace('/dashboard');
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message);
        setLoading(false);
        return;
      }

      localStorage.setItem('kampusx_token', data.data.token);
      localStorage.setItem('kampusx_user', JSON.stringify(data.data.user));
      router.push('/dashboard');
    } catch (err) {
      setError('Terjadi kesalahan koneksi. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-academic flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative backdrop shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[5%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-[420px] relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-indigo-500/25">
            <GraduationCap className="text-white w-8 h-8" />
          </div>
          <h1 className="text-white text-3xl font-extrabold tracking-wide">Kampus X</h1>
          <p className="text-indigo-200/60 text-xs mt-1.5 font-medium">Sistem Informasi Akademik Terpadu</p>
        </div>

        <div className="glass-panel rounded-3xl shadow-2xl p-8 border border-white/10">
          <div className="text-center mb-6">
            <h2 className="text-slate-100 text-lg font-bold">Masuk ke Akun</h2>
            <p className="text-slate-400 text-xs mt-1">Masukkan username dan password Anda</p>
          </div>

          {error && (
            <div className="mb-5 p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl animate-shake">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="text-rose-400 w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="text-rose-300 text-xs font-semibold leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-slate-500 w-4 h-4" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                  className="input-field pl-11 text-xs" placeholder="Masukkan username"
                  autoComplete="username" autoFocus />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-slate-500 w-4 h-4" />
                <input type={showPassword ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-11 pr-11 text-xs" placeholder="Masukkan password"
                  autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-300 transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading || !username || !password}
              className="btn-primary w-full flex items-center justify-center gap-2 text-xs py-3 mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <div className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <span>Masuk</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-650 text-[10px] font-medium mt-6">
          © {new Date().getFullYear()} Kampus X. All rights reserved.
        </p>
      </div>
    </div>
  );
}
