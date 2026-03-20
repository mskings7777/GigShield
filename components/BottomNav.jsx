"use client";
import { Home, Shield, FileText, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', icon: Home, path: '/dashboard' },
    { label: 'Plans', icon: Shield, path: '/plans' },
    { label: 'Claims', icon: FileText, path: '/claims' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-md left-1/2 -translate-x-1/2 bg-[#0B0E14]/90 backdrop-blur-2xl border-t border-white/5 pb-6 pt-3 px-6 z-50">
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link key={item.path} href={item.path} className="flex flex-col items-center gap-1.5 group">
              <div className={`p-2 rounded-2xl transition-all duration-300 ${isActive ? 'bg-primary/20 text-primary shadow-glow-blue' : 'text-text-secondary group-hover:text-white group-hover:bg-white/5'}`}>
                <Icon size={22} />
              </div>
              <span className={`text-[10px] font-medium transition-colors leading-none ${isActive ? 'text-primary' : 'text-text-secondary group-hover:text-white'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
