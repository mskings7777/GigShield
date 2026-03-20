"use client";
import React, { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import ClaimCard from '@/components/ClaimCard';
import Skeleton from '@/components/Skeleton';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function ClaimsPage() {
  const { claims, setClaims } = useStore();
  const [loading, setLoading] = useState(!claims || claims.length === 0);
  const [filter, setFilter] = useState('All');
  const [expandedClaim, setExpandedClaim] = useState(null);

  useEffect(() => {
    async function fetchClaims() {
      try {
        const res = await fetch('/api/claims');
        const data = await res.json();
        setClaims(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    if (!claims || claims.length === 0) {
      fetchClaims();
    } else {
      setLoading(false);
    }
  }, [claims, setClaims]);

  if (loading) {
    return (
      <div className="p-6 space-y-6 pt-12 min-h-screen">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  const tabs = ['All', 'Approved', 'Pending', 'Rejected'];
  const filteredClaims = filter === 'All' ? claims : claims.filter(c => c.status === filter);

  // Calculate stats
  const totalClaims = claims.length;
  const approvedClaims = claims.filter(c => c.status === 'Approved');
  const totalPayouts = approvedClaims.reduce((acc, curr) => acc + curr.amount, 0);
  const approvalRate = totalClaims > 0 ? Math.round((approvedClaims.length / totalClaims) * 100) : 0;

  return (
    <PageTransition className="pt-10 px-6 min-h-screen bg-background pb-32">
      <h1 className="text-2xl font-bold mb-6">Claims History</h1>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass-panel p-3 rounded-2xl text-center border border-white/5">
          <p className="text-[10px] text-text-secondary uppercase mb-1 font-bold tracking-wider">Total</p>
          <p className="text-xl font-bold">{totalClaims}</p>
        </div>
        <div className="glass-panel p-3 rounded-2xl text-center border border-primary/20 bg-primary/5 shadow-glow-blue">
          <p className="text-[10px] text-primary uppercase mb-1 font-bold tracking-wider">Payouts</p>
          <p className="text-xl font-bold text-primary">₹{totalPayouts}</p>
        </div>
        <div className="glass-panel p-3 rounded-2xl text-center border border-white/5">
          <p className="text-[10px] text-text-secondary uppercase mb-1 font-bold tracking-wider">Approval</p>
          <p className="text-xl font-bold">{approvalRate}%</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-2 no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              filter === tab ? 'bg-white text-black shadow-lg' : 'bg-white/5 text-text-secondary hover:bg-white/10'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Claim Cards */}
      <div className="space-y-4">
        {filteredClaims.length === 0 ? (
          <div className="text-center p-8 text-text-secondary">
            No claims found for this filter.
          </div>
        ) : (
          filteredClaims.map((claim) => (
            <div key={claim.id} className="glass-panel rounded-xl overflow-hidden border border-white/5 transition-colors hover:border-white/10">
              <ClaimCard 
                claim={claim} 
                onClick={() => setExpandedClaim(expandedClaim === claim.id ? null : claim.id)} 
              />
              
              <AnimatePresence>
                {expandedClaim === claim.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 border-t border-white/10 mt-2 text-sm space-y-3">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-text-secondary text-xs uppercase tracking-wider font-semibold">Validation Details</span>
                        <span className="font-semibold text-[10px] bg-white/5 px-2 py-1 rounded text-white border border-white/10">Zone: Indiranagar</span>
                      </div>
                      
                      <div className="bg-black/50 rounded-xl p-3 space-y-2 border border-white/5">
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 size={14} className="text-success shrink-0" />
                          <span className="text-text-secondary flex-1">AI Fraud Score Analysis:</span>
                          <span className={`${claim.fraudScore < 30 ? 'text-success' : 'text-warning'} font-mono font-bold`}>{claim.fraudScore}/100</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 size={14} className="text-success shrink-0" />
                          <span className="text-text-secondary flex-1">Demand Drop Verified:</span>
                          <span className="text-white font-mono font-bold">42%</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 size={14} className="text-success shrink-0" />
                          <span className="text-text-secondary flex-1">Trigger Condition:</span>
                          <span className="text-white font-medium">{claim.trigger}</span>
                        </div>
                      </div>
                      
                      {claim.status === 'Approved' && (
                        <div className="text-xs text-primary bg-primary/10 p-3 rounded-xl text-center border border-primary/20 shadow-glow-blue mt-3">
                          Payout of <strong>₹{claim.amount}</strong> sent to UPI ID ending in @okaxis
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </PageTransition>
  );
}
