import { CloudRain, Sun, Cloud, CloudLightning } from 'lucide-react';

export default function WeatherCard({ temp, condition, rainfall }) {
  const getIcon = () => {
    switch(condition?.toLowerCase()) {
      case 'heavy rain': return <CloudRain size={28} className="text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />;
      case 'thunderstorm': return <CloudLightning size={28} className="text-warning drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />;
      case 'cloudy': return <Cloud size={28} className="text-secondary drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />;
      default: return <Sun size={28} className="text-warning" />;
    }
  };

  return (
    <div className="glass-panel p-4 rounded-2xl flex items-center justify-between border-l-4 border-l-primary">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-full">
          {getIcon()}
        </div>
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-wider">Weather</p>
          <p className="font-semibold text-lg">{condition}</p>
        </div>
      </div>
      <div className="text-right flex flex-col justify-center items-end">
        <p className="text-2xl font-bold leading-none mb-1">{temp}°C</p>
        <p className="text-xs text-primary font-medium">{rainfall} rain</p>
      </div>
    </div>
  );
}
