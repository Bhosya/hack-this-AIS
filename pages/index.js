import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (token) {
      router.replace('/dashboard');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-academic flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin inline-block w-10 h-10 border-4 border-white border-t-transparent rounded-full mb-4" />
        <p className="text-white/80 text-sm">Memuat Sistem Informasi Akademik...</p>
      </div>
    </div>
  );
}
