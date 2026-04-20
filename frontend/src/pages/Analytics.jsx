import React from 'react';
import { Activity, Zap, Target, TrendingUp } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right-10 duration-700">
      <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">AI Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Avg Scan Speed', val: '0.4s', icon: Zap, color: 'text-yellow-400' },
          { label: 'Pattern Detection', val: '14.2k', icon: Target, color: 'text-blue-400' },
          { label: 'Al Confidence', val: '99.8%', icon: TrendingUp, color: 'text-emerald-400' },
          { label: 'System Load', val: '12%', icon: Activity, color: 'text-purple-400' },
        ].map((item, i) => (
          <div key={i} className="glass p-6 rounded-3xl group hover:neon-emerald transition-all">
            <item.icon className={`${item.color} mb-3`} size={20} />
            <div className="text-3xl font-black text-white">{item.val}</div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="glass p-10 rounded-[3rem] h-64 flex items-end justify-between gap-4 px-12">
        {[60, 40, 90, 70, 85, 45, 95, 60, 80].map((h, i) => (
          <div key={i} className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-500 rounded-t-xl transition-all duration-1000" style={{ height: `${h}%` }}>
          </div>
        ))}
      </div>
      <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-[0.4em]">Weekly Threat Capture Log • Automated Data</p>
    </div>
  );
}