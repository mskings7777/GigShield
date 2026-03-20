"use client";
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Users, Shield, Banknote, AlertTriangle } from 'lucide-react';
import PageTransition from '@/components/PageTransition';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    async function fetchAdminData() {
      const [stRes, evRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/events')
      ]);
      setStats(await stRes.json());
      setEvents(await evRes.json());
    }
    fetchAdminData();
  }, []);

  const payoutData = [
    { day: 'Mon', amount: 12000 },
    { day: 'Tue', amount: 35000 },
    { day: 'Wed', amount: 15000 },
    { day: 'Thu', amount: 48000 },
    { day: 'Fri', amount: 2000 },
    { day: 'Sat', amount: 0 },
    { day: 'Sun', amount: 0 },
  ];

  const triggerData = [
    { name: 'Rain', count: 450 },
    { name: 'AQI', count: 210 },
    { name: 'Temp', count: 50 },
    { name: 'Socio', count: 12 },
  ];

  const riskPieData = [
    { name: 'Bangalore', value: 55 },
    { name: 'Mumbai', value: 25 },
    { name: 'Delhi', value: 20 },
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <PageTransition className="pt-10 px-6 min-h-screen bg-black pb-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold leading-tight">Admin<br/><span className="text-primary text-xl">Command Center</span></h1>
        <div className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
          <Shield className="text-primary" size={20} />
        </div>
      </div>

      {stats ? (
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="glass-panel p-4 rounded-2xl border border-white/5 shadow-xl">
            <Users size={20} className="text-primary mb-2" />
            <p className="text-xs text-text-secondary uppercase font-semibold">Total Workers</p>
            <p className="text-xl font-bold">{stats.totalWorkers.toLocaleString()}</p>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-white/5 shadow-xl">
            <Shield size={20} className="text-success mb-2" />
            <p className="text-xs text-text-secondary uppercase font-semibold">Active Policies</p>
            <p className="text-xl font-bold">{stats.activePolicies.toLocaleString()}</p>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-primary/20 bg-primary/5 shadow-glow-blue">
            <Banknote size={20} className="text-secondary mb-2" />
            <p className="text-xs text-primary uppercase font-semibold">Collected Premium</p>
            <p className="text-xl font-bold text-secondary">₹{stats.weeklyPremiums.toLocaleString()}</p>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-warning/20 bg-warning/5 shadow-glow-amber">
            <AlertTriangle size={20} className="text-warning mb-2" />
            <p className="text-xs text-warning uppercase font-semibold">Total Paid Out</p>
            <p className="text-xl font-bold text-warning">₹{stats.totalPayouts.toLocaleString()}</p>
          </div>
        </div>
      ) : (
        <div className="animate-pulse grid grid-cols-2 gap-4 mb-8">
          <div className="h-28 bg-white/5 rounded-xl block" />
          <div className="h-28 bg-white/5 rounded-xl block" />
          <div className="h-28 bg-white/5 rounded-xl block" />
          <div className="h-28 bg-white/5 rounded-xl block" />
        </div>
      )}

      {/* Payouts Chart */}
      <h3 className="font-bold mb-3 text-sm uppercase tracking-widest text-text-secondary">Weekly Payouts</h3>
      <div className="glass-panel p-4 pb-0 rounded-2xl h-48 mb-6 border border-white/5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={payoutData}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={10} stroke="#94A3B8" />
            <Tooltip contentStyle={{ backgroundColor: '#131720', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
            <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <h3 className="font-bold text-xs mb-3 uppercase tracking-widest text-text-secondary">Claims / Trigger</h3>
          <div className="glass-panel p-2 pb-0 rounded-2xl h-36 border border-white/5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={triggerData}>
                <XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} stroke="#94A3B8" />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#131720', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-xs mb-3 uppercase tracking-widest text-text-secondary">Risk by City</h3>
          <div className="glass-panel p-2 rounded-2xl h-36 border border-white/5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskPieData} innerRadius={25} outerRadius={45} dataKey="value" stroke="none">
                  {riskPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#131720', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <h3 className="font-bold mb-3 text-sm uppercase tracking-widest text-text-secondary">Live Analytics Feed</h3>
      <div className="space-y-3">
        {events.map(ev => (
          <div key={ev.id} className="glass-panel p-4 rounded-xl border-l-4 border-l-destructive shadow-xl group hover:bg-white/5 transition-colors">
            <div className="flex justify-between items-start mb-1">
              <h4 className="font-bold text-white text-sm">{ev.title}</h4>
              <span className="text-[10px] bg-destructive/20 text-destructive px-2 py-0.5 rounded shadow-[0_0_8px_rgba(239,68,68,0.5)] uppercase font-bold tracking-wider">{ev.severity} Alert</span>
            </div>
            <p className="text-xs text-text-secondary mb-2">{ev.zone}</p>
            <div className="text-xs font-semibold text-warning">Demand Drop: {ev.demandDrop}%</div>
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
