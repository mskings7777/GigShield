import React from 'react';

export default function ProgressBar({ current, max, colorClass = "bg-primary" }) {
  const percentage = Math.min((current / max) * 100, 100);
  
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-text-secondary font-medium"><span className="text-white">₹{current}</span> used</span>
        <span className="text-text-secondary font-medium">₹{max} limit</span>
      </div>
      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${colorClass} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
