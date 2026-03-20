"use client";
import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import RiskGauge from '@/components/RiskGauge';
import WeatherCard from '@/components/WeatherCard';
import AqiIndicator from '@/components/AqiIndicator';
import ProgressBar from '@/components/ProgressBar';
import ClaimCard from '@/components/ClaimCard';
import Link from 'next/link';
import { ShieldCheck, MapPin, TrendingDown, ArrowRight, ShieldAlert } from 'lucide-react';
import Skeleton from '@/components/Skeleton';

export default function Dashboard() {
  const { worker, policy, setPolicy, risk, setRisk, weather, setWeather, aqi, setAqi, claims, setClaims, ui, setUi } = useStore();

  useEffect(() => {
    async function loadData() {
      if (ui.isLoading) return;
      setUi({ isLoading: true });
      try {
        const [polRes, rskRes, wthRes, aqiRes, dmdRes, clmRes] = await Promise.all([
          fetch('/api/policy/active'),
          fetch('/api/risk/assess', { method: 'POST' }),
          fetch('/api/weather/current'),
          fetch('/api/aqi/current'),
          fetch('/api/demand/drop'),
          fetch('/api/claims')
        ]);

        const [pol, rsk, wth, aq, dmd, clm] = await Promise.all([
          polRes.json(), rskRes.json(), wthRes.json(), aqiRes.json(), dmdRes.json(), clmRes.json()
        ]);

        setPolicy(pol);
        setRisk({ ...rsk, demandDrop: dmd.percentage });
        setWeather(wth);
        setAqi(aq);
        setClaims(clm);
      } catch (e) {
        console.error("Failed to load dashboard data", e);
      } finally {
        setUi({ isLoading: false });
      }
    }

    if (!policy && !ui.isLoading) {
      loadData();
    }
  }, [policy, ui.isLoading, setUi, setPolicy, setRisk, setWeather, setAqi, setClaims]);

  if (ui.isLoading || !policy) {
    return (
      <div className="p-6 space-y-6 min-h-screen pt-12">
        <div className="flex justify-between items-center mb-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <PageTransition className="pt-10 px-6 bg-background min-h-screen pb-32">
      {/* Section A: Greeting */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            Good evening, <span className="text-primary">{worker?.name || 'Rahul'}</span> 👋
          </h1>
          <div className="flex items-center gap-1 text-xs text-text-secondary bg-white/5 py-1 px-3 rounded-full w-max border border-white/5">
            <MapPin size={12} className="text-primary" />
            {worker?.zone || 'Indiranagar'}, {worker?.city || 'Bangalore'}
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5 shadow-glow-blue cursor-pointer">
          <div className="w-full h-full bg-card rounded-full flex items-center justify-center font-bold text-lg">
            {(worker?.name || 'R')[0]}
          </div>
        </div>
      </div>

      {/* Section B: Active Policy */}
      <div className="glass-panel p-5 rounded-3xl mb-6 relative overflow-hidden border border-white/5 shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />

        <div className="flex justify-between items-start mb-6 align-top">
          <div className="flex gap-3">
            <div className="p-2 bg-success/20 text-success rounded-xl h-max shadow-glow-cyan">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">{policy.planName}</h2>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-success/20 text-success text-[10px] font-bold rounded-full uppercase tracking-wider">Active</span>
                <span className="text-xs text-text-secondary font-medium">{policy.daysRemaining} days left</span>
              </div>
            </div>
          </div>
        </div>

        <ProgressBar current={policy.coverageUsed} max={policy.coverageLimit} colorClass="bg-gradient-to-r from-success to-primary" />

        <div className="mt-5 pt-4 border-t border-white/5 flex gap-4">
          <Link href="/plans" className="text-xs font-semibold text-primary hover:text-white transition-colors">Upgrade Plan</Link>
          <Link href="/claims" className="text-xs font-semibold text-text-secondary hover:text-white transition-colors">Claim Details</Link>
        </div>
      </div>

      {/* Section C: Live Risk Monitor */}
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><ShieldAlert size={18} className="text-warning" /> Live Risk Monitor</h3>
      <div className="gap-4 mb-4">
        {weather && <WeatherCard temp={weather.temp} condition={weather.condition} rainfall={weather.rainfall} />}
        <div className="mt-5 glass-panel p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-white/5 hover:bg-white/5 transition-colors">
          <RiskGauge score={risk?.score || 0} size={100} strokeWidth={8} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {aqi && <AqiIndicator value={aqi.value} category={aqi.category} />}

        {risk?.demandDrop && (
          <div className="glass-panel p-4 rounded-2xl flex flex-col justify-center border-l-4 border-l-destructive hover:bg-white/5 transition-colors">
            <h3 className="text-[10px] text-text-secondary uppercase tracking-wider mb-1 font-bold">Demand Drop</h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl font-bold text-destructive">{risk.demandDrop}%</span>
              <TrendingDown size={24} className="text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            </div>
            <p className="text-[10px] text-text-secondary leading-tight">High likelihood of income loss today due to conditions.</p>
          </div>
        )}
      </div>

      {/* Section D: Recent Claims */}
      <div className="flex justify-between items-end mb-4">
        <h3 className="font-bold text-lg">Recent Claims</h3>
        <Link href="/claims" className="text-xs text-primary font-semibold flex items-center gap-1 hover:text-white transition-colors">
          View All <ArrowRight size={12} />
        </Link>
      </div>

      <div className="space-y-3 mb-8">
        {claims?.slice(0, 3).map(claim => (
          <ClaimCard key={claim.id} claim={claim} />
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </PageTransition>
  );
}
