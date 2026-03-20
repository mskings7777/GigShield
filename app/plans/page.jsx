"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import RiskGauge from '@/components/RiskGauge';
import PlanCard from '@/components/PlanCard';
import Skeleton from '@/components/Skeleton';
import { AlertCircle, Shield, CheckCircle2 } from 'lucide-react';

export default function PlansPage() {
  const router = useRouter();
  const { risk, setRisk, worker } = useStore();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [plansRes, riskRes] = await Promise.all([
          fetch('/api/plans'),
          !risk ? fetch('/api/risk/assess', { method: 'POST' }) : null
        ]);
        
        const plansData = await plansRes.json();
        setPlans(plansData);
        
        // Auto select recommended plan
        const recommended = plansData.find(p => p.style === 'recommended');
        if (recommended) setSelectedPlan(recommended);
        
        if (riskRes) {
          const riskData = await riskRes.json();
          setRisk(riskData);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [risk, setRisk]);

  const handlePurchase = async () => {
    if (!selectedPlan) return;
    setIsPurchasing(true);
    
    try {
      await fetch('/api/policy/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: selectedPlan.id })
      });
      
      setPurchaseSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (e) {
      console.error(e);
      setIsPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6 pt-12 min-h-screen">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (purchaseSuccess) {
    return (
      <PageTransition className="flex flex-col items-center justify-center p-6 text-center min-h-screen">
        <div className="w-32 h-32 bg-success/20 rounded-full flex items-center justify-center mb-6 animate-[bounce_1s_ease-in-out_infinite] shadow-[0_0_50px_rgba(16,185,129,0.4)]">
          <CheckCircle2 size={64} className="text-success" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
        <p className="text-text-secondary mb-8">Activating your {selectedPlan?.name} plan...</p>
      </PageTransition>
    );
  }

  const factors = risk?.factors || { weather: 30, flood: 25, pollution: 20, social: 15, traffic: 10 };
  const getFactorColor = (val) => val > 25 ? 'bg-destructive' : val > 15 ? 'bg-warning' : 'bg-primary';

  return (
    <PageTransition className="pt-10 px-6 min-h-screen bg-background pb-32">
      <h1 className="text-2xl font-bold mb-6">Insurance Plans</h1>

      {/* Risk Assessment Banner */}
      <div className="glass-panel p-5 rounded-3xl mb-6 relative overflow-hidden border border-white/5 shadow-xl">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 blur-3xl rounded-full" />
        
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield size={18} className="text-secondary" /> AI Risk Assessment for {worker?.zone || 'Indiranagar'}
        </h3>
        
        <div className="flex gap-6 items-center mb-2">
          <div className="shrink-0 scale-90 origin-left">
            <RiskGauge score={risk?.score || 65} size={90} strokeWidth={6} />
          </div>
          <div className="flex-1 space-y-2">
            {Object.entries(factors).map(([key, val]) => (
              <div key={key}>
                <div className="flex justify-between text-[10px] text-text-secondary mb-1">
                  <span className="capitalize">{key}</span>
                  <span>{val}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${getFactorColor(val)}`} style={{ width: `${val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      {(risk?.score || 65) > 50 && (
        <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex gap-3 text-primary text-sm mb-6 shadow-glow-blue">
          <AlertCircle size={24} className="shrink-0" />
          <p>⚠️ High risk forecast this week. <strong>Enhanced plan</strong> highly recommended for adequate protection.</p>
        </div>
      )}

      {/* Plan Cards */}
      <div className="space-y-4 mb-10">
        {plans.map((plan) => (
          <PlanCard 
            key={plan.id}
            plan={plan}
            isSelected={selectedPlan?.id === plan.id}
            onClick={setSelectedPlan}
          />
        ))}

        {selectedPlan && (
          <div className="fixed bottom-[4.5rem] left-0 right-0 p-4 z-40 bg-gradient-to-t from-background via-background to-transparent flex justify-center">
            <button 
              onClick={handlePurchase}
              disabled={isPurchasing}
              className="w-full max-w-[calc(28rem-2rem)] btn-primary py-4 shadow-[0_0_20px_rgba(59,130,246,0.5)] disabled:opacity-70 flex justify-center items-center gap-2"
            >
              {isPurchasing ? (
                <div className="w-5 h-5 border-2 border-white/60 border-t-white rounded-full animate-spin" />
              ) : `Purchase ${selectedPlan.name} (₹${selectedPlan.premium})`}
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </PageTransition>
  );
}
