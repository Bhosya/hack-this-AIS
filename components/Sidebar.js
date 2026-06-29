import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  User, 
  GraduationCap, 
  FileText, 
  Calendar, 
  ClipboardList, 
  FileSpreadsheet,
  LogOut,
  Shield
} from 'lucide-react';

const roleMenus = {
  admin: [
    {
      section: 'Menu Utama',
      items: [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/profile', label: 'Profil Saya', icon: User },
      ],
    },
    {
      section: 'Akademik',
      items: [
        { href: '/mahasiswa', label: 'Mahasiswa', icon: GraduationCap },
        { href: '/nilai', label: 'Nilai', icon: FileText },
        { href: '/jadwal', label: 'Jadwal Kuliah', icon: Calendar },
      ],
    },
  ],
  dosen: [
    {
      section: 'Menu Utama',
      items: [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/profile', label: 'Profil Saya', icon: User },
      ],
    },
    {
      section: 'Akademik',
      items: [
        { href: '/mahasiswa', label: 'Mahasiswa', icon: GraduationCap },
        { href: '/nilai', label: 'Nilai', icon: FileText },
        { href: '/jadwal', label: 'Jadwal Kuliah', icon: Calendar },
      ],
    },
  ],
  mahasiswa: [
    {
      section: 'Menu Utama',
      items: [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/profile', label: 'Profil Saya', icon: User },
      ],
    },
    {
      section: 'Akademik',
      items: [
        { href: '/nilai', label: 'Nilai', icon: FileText },
        { href: '/jadwal', label: 'Jadwal Kuliah', icon: Calendar },
      ],
    },
  ],
};

export default function Sidebar({ isOpen, onClose }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('kampusx_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('kampusx_user');
    localStorage.removeItem('kampusx_token');
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-[260px]
          bg-academic shadow-2xl
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Logo area */}
        <div className="px-6 py-5 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight tracking-wide">Kampus X</h1>
              <p className="text-indigo-200/60 text-xs">Portal Akademik</p>
            </div>
          </Link>
        </div>

        {/* User info */}
        {user && (
          <div className="px-6 py-4 border-b border-white/10 bg-slate-900/20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-xl flex items-center justify-center font-bold">
                {user.nama?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-100 text-sm font-semibold truncate">{user.nama}</p>
                <p className="text-indigo-300/80 text-xs capitalize font-medium">{user.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {(roleMenus[user?.role] || roleMenus.mahasiswa).map((section) => (
            <div key={section.section}>
              <p className="px-3 text-[10px] font-bold text-indigo-300/40 uppercase tracking-wider mb-2">
                {section.section}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = router.pathname === item.href || 
                    (item.href !== '/dashboard' && router.pathname.startsWith(item.href));
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`sidebar-link group ${isActive ? 'active' : ''}`}
                      onClick={onClose}
                    >
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Logout Button in Sidebar (Mobile & general convenience) */}
        <div className="px-3 py-3 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-4 py-3 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-all duration-200 text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-slate-950/20">
          <p className="text-slate-500 text-[10px] text-center font-medium">
            © {new Date().getFullYear()} Kampus X • v3.2.1
          </p>
        </div>
      </aside>
    </>
  );
}
