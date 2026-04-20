import React from 'react';
import { Shield, Globe, Zap } from 'lucide-react';
export default function StatsGrid() {
  const s = [
    { l: 'Total Scans', v: '12,842', i: Globe, c: 'text-blue-400' },
    { l: 'Blocked', v: '1,204', i: Shield, c: 'text-emerald-400' },
    { l: 'AI Accuracy', v: '99.2%', i: Zap, c: 'text-yellow-400' }
  ];
  return (
    <div className="grid grid-cols-3 gap-6 mb-10">
      {s.map(x => (
        <div key={x.l} className="glass p-6 rounded-3xl group hover:border-white/20 transition-all">
          <x.i className={`${x.c} mb-3`} size={24} />
          <div className="text-3xl font-black">{x.v}</div>
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{x.l}</div>
        </div>
      ))}
    </div>
  );
}