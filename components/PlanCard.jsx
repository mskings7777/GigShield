"use client";
import React from 'react';

export default function PlanCard({ plan, isSelected, onClick }) {
  const { name, premium, coverage, desc, style } = plan;
  
  let cardClasses = "glass-panel p-5 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden ";
  let borderClass = "border-transparent";
  
  if (style === 'recommended') {
    cardClasses += " shadow-glow-blue scale-[1.02] ";
    borderClass = "border-primary";
  } else if (style === 'gold') {
    cardClasses += " shadow-glow-amber ";
    borderClass = "border-warning/50";
  } else if (isSelected) {
    cardClasses += " ring-2 ring-primary shadow-glow-cyan ";
  }

  return (
    <div className={`${cardClasses} border ${borderClass}`} onClick={() => onClick && onClick(plan)}>
      {style === 'recommended' && (
        <div className="absolute top-0 right-0 bg-primary text-[10px] font-bold px-3 py-1 rounded-bl-xl tracking-wider uppercase text-white shadow-glow-blue">
          Recommended
        </div>
      )}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-white">{name}</h3>
        <span className="text-xl font-extrabold text-primary">₹{premium}<span className="text-sm font-normal text-text-secondary">/wk</span></span>
      </div>
      <p className="text-sm text-text-secondary mb-4">{desc}</p>
      
      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
        <span className="text-xs text-text-secondary">Coverage up to</span>
        <span className="font-bold text-success">₹{coverage}</span>
      </div>
    </div>
  );
}
