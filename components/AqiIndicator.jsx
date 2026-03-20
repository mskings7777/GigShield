export default function AqiIndicator({ value, category }) {
  const percentage = Math.min((value / 500) * 100, 100);
  
  let badgeClass = 'bg-success/20 text-success';
  let gradientClass = 'from-success to-success/50';
  
  if (value > 50) { 
    badgeClass = 'bg-warning/20 text-warning'; 
    gradientClass = 'from-warning to-warning/50'; 
  }
  if (value > 100) { 
    badgeClass = 'bg-destructive/20 text-destructive'; 
    gradientClass = 'from-destructive to-destructive/50'; 
  }

  return (
    <div className="glass-panel p-4 rounded-2xl w-full border-l-4 border-l-transparent" style={{ borderColor: `var(--accent-${value > 100 ? 'red' : value > 50 ? 'amber' : 'green'})`}}>
      <div className="flex justify-between items-center mb-2">
        <div>
          <h3 className="text-[10px] text-text-secondary uppercase tracking-wider font-bold mb-0.5">Air Quality</h3>
          <p className="text-2xl font-bold leading-none">{value}</p>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${badgeClass}`}>
          {category}
        </div>
      </div>
      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mt-3">
        <div 
          className={`h-full rounded-full bg-gradient-to-r ${gradientClass} transition-all duration-1000`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-text-secondary mt-1">
        <span>Good</span>
        <span>Severe</span>
      </div>
    </div>
  );
}
