import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { MapPin, User, Calendar, Clock, BookOpen } from 'lucide-react';

const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export default function JadwalPage() {
  const router = useRouter();
  const [jadwal, setJadwal] = useState([]);
  const [selectedDay, setSelectedDay] = useState('Senin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('kampusx_token');
    if (!token) {
      router.replace('/login');
      return;
    }
    fetchJadwal();
  }, [router]);

  const fetchJadwal = async () => {
    try {
      const { jadwal: data } = await import('../data/db');
      setJadwal(data);
    } catch (e) {} finally {
      setLoading(false);
    }
  };

  const filteredJadwal = jadwal.filter((j) => j.hari === selectedDay);

  const daySchedule = {
    Senin: filteredJadwal,
    Selasa: jadwal.filter((j) => j.hari === 'Selasa'),
    Rabu: jadwal.filter((j) => j.hari === 'Rabu'),
    Kamis: jadwal.filter((j) => j.hari === 'Kamis'),
    Jumat: jadwal.filter((j) => j.hari === 'Jumat'),
    Sabtu: jadwal.filter((j) => j.hari === 'Sabtu'),
  };

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-3" />
        <p className="text-slate-400 text-xs">Memuat jadwal...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-100">Jadwal Kuliah</h2>
        <p className="text-[10px] text-slate-400 mt-0.5">
          Jadwal perkuliahan Semester Ganjil 2024/2025
        </p>
      </div>

      {/* Day selector */}
      <div className="flex flex-wrap gap-2">
        {days.map((day) => {
          const count = daySchedule[day]?.length || 0;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                selectedDay === day
                  ? 'bg-indigo-600/20 text-indigo-400 border-indigo-500/40 shadow-inner shadow-indigo-500/5'
                  : 'bg-slate-900/40 text-slate-400 border-slate-800 hover:bg-slate-800/40 hover:text-slate-200'
              }`}
            >
              {day}
              <span className={`ml-1.5 text-[10px] ${
                selectedDay === day ? 'text-indigo-300' : 'text-slate-500'
              }`}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Schedule cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredJadwal.length === 0 ? (
          <div className="card text-center py-12 col-span-2 border-dashed border-slate-800">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-slate-650" />
            <p className="text-xs text-slate-500">Tidak ada jadwal kuliah untuk hari ini</p>
          </div>
        ) : (
          filteredJadwal
            .sort((a, b) => a.jam_mulai.localeCompare(b.jam_mulai))
            .map((item) => (
              <div key={item.id} className="card !p-5 hover:border-indigo-550 border-l-4 border-l-indigo-500/60 flex flex-col justify-between h-40">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-200">{item.nama_mk}</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono tracking-wide">{item.kode_mk}</p>
                  </div>
                  <span className="status-badge bg-indigo-500/10 text-indigo-400 border-indigo-500/20 text-[10px] py-0.5 px-2.5 font-bold">
                    {item.sks} SKS
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-[10px] text-slate-400 border-t border-slate-800/40 pt-3">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{item.jam_mulai} - {item.jam_selesai}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.ruang}</span>
                  </div>
                  <div className="flex items-center gap-1 truncate">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span className="truncate">{item.dosen.split(',')[0]}</span>
                  </div>
                </div>
              </div>
            ))
        )}
      </div>

      {/* Weekly overview */}
      <div className="card">
        <h3 className="text-xs font-bold text-slate-200 mb-4 tracking-wide uppercase">Ringkasan Mingguan</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {days.map((day) => {
            const count = daySchedule[day]?.length || 0;
            const totalSks = daySchedule[day]?.reduce((s, j) => s + j.sks, 0) || 0;
            return (
              <div
                key={day}
                className={`p-3.5 rounded-xl text-center border transition-all ${
                  selectedDay === day 
                    ? 'bg-indigo-500/10 border-indigo-500/30' 
                    : 'bg-slate-900/30 border-slate-800/60'
                }`}
              >
                <p className="text-[10px] font-bold text-slate-400">{day}</p>
                <p className="text-xl font-extrabold text-slate-200 mt-1">{count}</p>
                <p className="text-[10px] text-indigo-300/80 font-medium mt-0.5">{totalSks} SKS</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
