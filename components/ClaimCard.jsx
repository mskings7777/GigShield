import React from 'react';
import { CloudRain, AlertTriangle, Wind } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ClaimCard({ claim, onClick }) {
  const { trigger, amount, status, timestamp } = claim;
  
  const getIcon = () => {
    const t = trigger?.toLowerCase();
    if (t?.includes('rain')) return <CloudRain size={20} className="text-primary" />;
    if (t?.includes('pollution') || t?.includes('aqi')) return <Wind size={20} className="text-warning" />;
    return <AlertTriangle size={20} className="text-destructive" />;
  };

  const date = new Date(timestamp).toLocaleDateString('en-IN', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div 
      className="glass-panel p-4 rounded-xl flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
      onClick={() => onClick && onClick(claim)}
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white/5 rounded-lg">
          {getIcon()}
        </div>
        <div>
          <h4 className="font-semibold text-sm text-white">{trigger}</h4>
          <p className="text-[10px] text-text-secondary mt-1">{date}</p>
        </div>
      </div>
      <div className="text-right flex flex-col items-end gap-1">
        <span className="font-bold text-lg text-white">₹{amount}</span>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
