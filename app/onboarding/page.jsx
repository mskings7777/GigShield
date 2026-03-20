"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';
import { useStore } from '@/store/useStore';
import PageTransition from '@/components/PageTransition';

export default function Onboarding() {
  const router = useRouter();
  const login = useStore(state => state.login);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', phone: '', platform: '', city: 'Bangalore', zone: '', avgDailyEarnings: 500, workingHours: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));
  
  const submit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', { 
        method: 'POST', 
        body: JSON.stringify(formData) 
      });
      const data = await res.json();
      await login(data);
      router.push('/dashboard');
    } catch (e) {
      setIsSubmitting(false);
    }
  };

  const platforms = [
    { id: 'Swiggy', color: 'bg-orange-500' },
    { id: 'Zomato', color: 'bg-red-500' },
    { id: 'Zepto', color: 'bg-indigo-500' },
    { id: 'Blinkit', color: 'bg-yellow-500' },
    { id: 'Amazon', color: 'bg-blue-500' },
  ];

  return (
    <PageTransition className="pt-12 px-6 flex flex-col min-h-screen">
      <div className="flex items-center mb-8">
        {step > 1 && (
          <button onClick={handleBack} className="p-2 bg-white/5 rounded-full mr-4 hover:bg-white/10 transition-colors">
            <ChevronLeft size={20} />
          </button>
        )}
        <h1 className="text-2xl font-bold">Registration</h1>
      </div>
      
      <StepIndicator currentStep={step} totalSteps={4} />

      <div className="flex-1 mt-4 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Personal Information</h2>
                  <p className="text-sm text-text-secondary mb-6">Let&apos;s get to know you better before issuing a policy.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="Enter your name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">Phone Number</label>
                  <div className="flex">
                    <span className="bg-white/10 border border-white/10 border-r-0 rounded-l-xl px-4 py-3 text-text-secondary">+91</span>
                    <input type="tel" className="flex-1 bg-white/5 border border-white/10 rounded-r-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="9876543210" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Platform</h2>
                  <p className="text-sm text-text-secondary mb-6">Which platform do you primarily deliver for?</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {platforms.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => setFormData({...formData, platform: p.id})}
                      className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${formData.platform === p.id ? 'border-primary bg-primary/10 shadow-glow-blue scale-105' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                    >
                      <div className={`w-10 h-10 rounded-full ${p.color} flex items-center justify-center font-bold text-white shadow-lg`}>
                        {p.id[0]}
                      </div>
                      <span className="font-medium text-sm">{p.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Work Details</h2>
                  <p className="text-sm text-text-secondary mb-6">This helps our AI customize your parametric plans.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">City</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary appearance-none transition-colors" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">Primary Zone</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary appearance-none transition-colors" value={formData.zone} onChange={e => setFormData({...formData, zone: e.target.value})}>
                    <option value="" disabled>Select your zone</option>
                    <option value="Indiranagar">Indiranagar</option>
                    <option value="Koramangala">Koramangala</option>
                    <option value="Whitefield">Whitefield</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">Average Daily Earnings: <span className="text-white">₹{formData.avgDailyEarnings}</span></label>
                  <input type="range" min="100" max="1500" step="50" className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer" value={formData.avgDailyEarnings} onChange={e => setFormData({...formData, avgDailyEarnings: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">Working Hours</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary appearance-none transition-colors" value={formData.workingHours} onChange={e => setFormData({...formData, workingHours: e.target.value})}>
                    <option value="" disabled>Select hours</option>
                    <option value="Morning Shift (6AM - 2PM)">Morning Shift (6AM - 2PM)</option>
                    <option value="Evening Shift (2PM - 10PM)">Evening Shift (2PM - 10PM)</option>
                    <option value="Full Day (10AM - 8PM)">Full Day (10AM - 8PM)</option>
                    <option value="Late Night (8PM - 4AM)">Late Night (8PM - 4AM)</option>
                  </select>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Review & Confirm</h2>
                  <p className="text-sm text-text-secondary mb-6">Please check your details before activating.</p>
                </div>
                <div className="glass-panel p-5 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-text-secondary">Name</span>
                    <span className="font-semibold">{formData.name || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-text-secondary">Phone</span>
                    <span className="font-semibold">+91 {formData.phone || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-text-secondary">Platform</span>
                    <span className="font-semibold">{formData.platform || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-text-secondary">Zone</span>
                    <span className="font-semibold">{formData.zone || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Target Income</span>
                    <span className="font-semibold text-success">₹{formData.avgDailyEarnings}/day</span>
                  </div>
                </div>
                <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex gap-3 text-primary text-sm mt-6">
                  <CheckCircle2 size={24} className="shrink-0" />
                  <p>Your details will be used to generate personalized parametric insurance quotes.</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 pb-12">
        {step < 4 ? (
          <button 
            onClick={handleNext}
            disabled={
              (step === 1 && (!formData.name || !formData.phone)) ||
              (step === 2 && !formData.platform) ||
              (step === 3 && (!formData.zone || !formData.workingHours))
            }
            className="btn-primary w-full disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
          >
            Next Step
          </button>
        ) : (
          <button 
            onClick={submit}
            disabled={isSubmitting}
            className="btn-primary w-full flex items-center justify-center gap-2 py-4"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : "Activate & View Dashboard"}
          </button>
        )}
      </div>
    </PageTransition>
  );
}
