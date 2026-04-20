import React, { useEffect, useState } from 'react';

export default function Terminal({ isLockdown }) {
  const [logs, setLogs] = useState([
    "[INFO] PhishGuard AI Core Initialized...",
    "[INFO] Loading Neural Patterns v4.2...",
    "[OK] Connection to ThreatFeed-API Established."
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = isLockdown 
        ? `[CRITICAL] Unauthorized access blocked at node ${Math.floor(Math.random() * 1000)}`
        : `[SECURE] Scanning background traffic... No threats found.`;
      
      setLogs(prev => [...prev.slice(-4), newLog]);
    }, 3000);
    return () => clearInterval(interval);
  }, [isLockdown]);

  return (
    <div className="glass bg-black/40 border border-white/5 rounded-[2rem] p-6 font-mono text-[11px] h-48 flex flex-col shadow-inner relative overflow-hidden">
      {/* Decorative Terminal Header */}
      <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
        <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
        <div className="w-2 h-2 rounded-full bg-emerald-500/50"></div>
        <span className="ml-2 text-slate-500 font-bold uppercase tracking-widest text-[9px]">Live System Diagnostics</span>
      </div>
      
      {/* Log Content */}
      <div className="flex-1 space-y-1 overflow-hidden">
        {logs.map((log, i) => (
          <div key={i} className={`transition-opacity duration-500 ${log.includes('CRITICAL') ? 'text-red-400 font-bold' : 'text-emerald-400/80'}`}>
            <span className="opacity-30 mr-2">[{new Date().toLocaleTimeString()}]</span> {log}
          </div>
        ))}
        <div className="animate-pulse text-emerald-500 inline-block w-2 h-4 bg-emerald-500 ml-1 translate-y-1"></div>
      </div>

      {/* Background Glow */}
      <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t pointer-events-none ${isLockdown ? 'from-red-500/5' : 'from-emerald-500/5'}`}></div>
    </div>
  );
}