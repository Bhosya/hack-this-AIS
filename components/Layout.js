import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (!token && router.pathname !== '/login') {
      router.replace('/login');
    } else if (token) {
      setAuthenticated(true);
    }
  }, [router]);

  // Don't show layout for login page
  if (router.pathname === '/login') {
    return <>{children}</>;
  }

  if (!authenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-slate-950/20">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>

        <footer className="bg-slate-900/40 backdrop-blur-md border-t border-slate-800/80 px-6 py-4.5 no-print">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>© {new Date().getFullYear()} Kampus X — Sistem Informasi Akademik</span>
            <span>v3.2.1 | Released under Academic License</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
