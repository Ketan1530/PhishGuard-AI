import React from 'react';
export default function RiskCircle({ score = 92 }) {
  const r = 60, c = 2 * Math.PI * r;
  return (
    <div className="glass p-8 rounded-[2.5rem] flex flex-col items-center">
      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Integrity</h3>
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90">
          <circle cx="72" cy="72" r={r} stroke="#1e293b" strokeWidth="10" fill="transparent" />
          <circle cx="72" cy="72" r={r} stroke="#10b981" strokeWidth="10" fill="transparent" strokeDasharray={c} strokeDashoffset={c - (score/100)*c} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center font-black">
          <div className="text-3xl">{score}%</div>
          <div className="text-[8px] text-emerald-500 uppercase">Secure</div>
        </div>
      </div>
    </div>
  );
}