"use client";
import React from 'react';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import { useRouter } from 'next/navigation';
import { Phone, MapPin, Clock, LogOut, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

export default function ProfilePage() {
  const { worker, logout } = useStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const earningsData = [
    { day: 'M', amt: 350 }, { day: 'T', amt: 400 }, { day: 'W', amt: 250 },
    { day: 'T', amt: 600 }, { day: 'F', amt: 550 }, { day: 'S', amt: 800 },
    { day: 'S', amt: 900 }
  ];

  return (
    <PageTransition className="pt-10 px-6 min-h-screen bg-background pb-32">
      <h1 className="text-2xl font-bold mb-6">Worker Profile</h1>

      <div className="glass-panel p-5 rounded-3xl mb-6 flex items-center gap-5 border border-white/5 relative overflow-hidden shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 blur-3xl" />
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 shadow-glow-blue z-10 shrink-0">
          <div className="w-full h-full bg-card rounded-full flex items-center justify-center font-bold text-3xl">
            {(worker?.name || 'R')[0]}
          </div>
        </div>
        <div className="z-10">
          <h2 className="text-xl font-bold">{worker?.name || 'Rahul Kumar'}</h2>
          <div className="flex items-center gap-1 text-sm text-text-secondary mt-1 tracking-wider">
            <Phone size={14} /> +91 {worker?.phone || '9876543210'}
          </div>
          <div className="mt-3 text-[10px] font-bold text-primary bg-primary/10 px-3 py-1.5 rounded inline-block uppercase tracking-wider">
            {worker?.platform || 'Swiggy'} Partner
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-white/5 rounded-lg group-hover:text-primary transition-colors text-text-secondary">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] text-text-secondary uppercase mb-0.5 font-bold">Service Zone</p>
              <p className="font-semibold text-sm">{worker?.zone || 'Indiranagar'}, {worker?.city || 'Bangalore'}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-text-secondary" />
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-white/5 rounded-lg group-hover:text-primary transition-colors text-text-secondary">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] text-text-secondary uppercase mb-0.5 font-bold">Shift Details</p>
              <p className="font-semibold text-sm">{worker?.workingHours || '10AM - 8PM'}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-text-secondary" />
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border border-success/20 bg-success/5 shadow-glow-cyan shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-success/20 rounded-lg text-success">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-[10px] text-success uppercase mb-0.5 font-bold">Identity Verification</p>
              <p className="font-semibold text-sm text-white">100% Verified & Active</p>
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-sm uppercase mb-4 text-text-secondary tracking-widest">Earnings History</h3>
      <div className="glass-panel p-4 pb-0 pt-6 rounded-2xl h-44 mb-10 border border-white/5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={earningsData}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={10} stroke="#94A3B8" />
            <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#131720', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="amt" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button onClick={handleLogout} className="w-full glass-panel p-4 rounded-xl border border-destructive/20 text-destructive font-bold flex items-center justify-center gap-2 hover:bg-destructive/10 transition-colors shadow-glow-red">
        <LogOut size={20} />
        Log Out Application
      </button>

      <BottomNav />
    </PageTransition>
  );
}
