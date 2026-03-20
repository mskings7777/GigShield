"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, Cpu, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import PageTransition from '@/components/PageTransition';

export default function LandingPage() {
  return (
    <PageTransition className="flex flex-col items-center justify-center p-6 text-center pt-20">
      {/* Animated Particles Simulation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDelay: '1s' }} />
      </div>

      <div className="z-10 w-full flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full" />
          <ShieldAlert size={80} className="text-primary relative z-10 animate-[pulse_3s_ease-in-out_infinite]" />
        </motion.div>

        <h1 className="text-4xl font-extrabold mb-4 tracking-tight leading-tight">
          Gig<span className="text-gradient">Shield</span>
        </h1>
        
        <p className="text-lg text-text-secondary mb-10 max-w-sm">
          Income protection for gig workers — <br/>
          <span className="text-white font-medium">automatic, instant, fair</span>
        </p>

        <div className="w-full flex gap-4 mb-12">
          <Link href="/onboarding" className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm sm:text-base">
            Get Started <ArrowRight size={18} />
          </Link>
          <Link href="/dashboard" className="btn-outline flex-1 flex items-center justify-center text-sm sm:text-base">
            Login
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full mb-12 text-left">
          <div className="glass-panel p-4 rounded-2xl flex gap-4 items-start border-l-2 border-l-primary hover:bg-white/5 transition-colors">
            <ShieldCheck className="text-primary mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-white mb-1">Parametric Triggers</h3>
              <p className="text-sm text-text-secondary">Automatic payouts based on weather & AQI data. No claims physical process.</p>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-2xl flex gap-4 items-start border-l-2 border-l-success hover:bg-white/5 transition-colors">
            <Zap className="text-success mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-white mb-1">Instant Payouts</h3>
              <p className="text-sm text-text-secondary">Money in your UPI wallet within minutes when adverse conditions are met.</p>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-2xl flex gap-4 items-start border-l-2 border-l-secondary hover:bg-white/5 transition-colors">
            <Cpu className="text-secondary mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-white mb-1">AI Fraud Detection</h3>
              <p className="text-sm text-text-secondary">Fair assessments automatically backed by leading geospatial AI analysis.</p>
            </div>
          </div>
        </div>

        <div className="mt-auto border-t border-white/10 pt-6 w-full">
          <p className="text-text-secondary text-sm">
            Join <span className="text-white font-bold">15M+</span> gig workers seeking protection.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
