import React from 'react';
import { AlertCircle, ShieldCheck, Info, ChevronRight } from 'lucide-react';

export default function ScanResults({ result }) {
  const isPhish = result.score > 70;

  return (
    <div className="mt-8 animate-in zoom-in duration-500">
      <div className={`p-8 rounded-[2.5rem] border-2 glass shadow-2xl ${isPhish ? 'border-red-500/40 bg-red-500/5' : 'border-emerald-500/40 bg-emerald-500/5'}`}>
        <div className="flex justify-between items-start mb-10">
          <div>
            <div className={`flex items-center gap-2 mb-2 px-3 py-1 rounded-full w-fit text-[10px] font-black uppercase tracking-[0.2em] ${isPhish ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-400'}`}>
              {isPhish ? <AlertCircle size={12}/> : <ShieldCheck size={12}/>} AI Analysis Result
            </div>
            <h4 className="text-3xl font-black text-white italic tracking-tighter uppercase">
              {result.classification}
            </h4>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 text-right min-w-[100px]">
            <div className={`text-3xl font-black ${isPhish ? 'text-red-500' : 'text-emerald-500'}`}>{result.score}%</div>
            <div className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Risk Score</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Info size={14}/> Forensic Breakdown
            </h5>
            {Object.entries(result.breakdown).map(([name, val]) => (
              <div key={name} className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-tighter">
                  <span className="text-slate-400">{name}</span>
                  <span className="text-white">{val}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-1000 ${isPhish ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="glass p-6 rounded-3xl border-white/5 relative flex flex-col justify-between">
            <p className="text-sm text-slate-300 leading-relaxed font-medium italic">
              "{result.explanation}"
            </p>
            <button className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-widest">
              View Detailed Heuristics <ChevronRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}