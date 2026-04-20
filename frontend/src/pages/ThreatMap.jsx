import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Shield, Zap, AlertCircle, Activity, 
  Terminal, ShieldCheck, MapPin, Radar, Crosshair,
  Lock, Search
} from 'lucide-react';

export default function ThreatMap() {
  const [logs, setLogs] = useState([
    { id: 1, time: '14:20:01', region: 'Eastern Europe', city: 'Moscow', type: 'SQL Injection', score: 92, status: 'BLOCKED' },
    { id: 2, time: '14:19:45', region: 'East Asia', city: 'Beijing', type: 'Spear Phishing', score: 85, status: 'INTERCEPTED' },
    { id: 3, time: '14:18:30', region: 'North America', city: 'San Francisco', type: 'Credential Harvest', score: 78, status: 'MITIGATED' },
  ]);

  const [analyzedCount, setAnalyzedCount] = useState(14205);
  const [liveThreats, setLiveThreats] = useState(12);
  const [isFlashing, setIsFlashing] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);

  // Geographic Calibration Database
  const locations = [
    { id: 1, top: '35%', left: '15%', region: 'North America', city: 'San Francisco', status: 'critical', type: 'threat' },
    { id: 2, top: '32%', left: '60%', region: 'Eastern Europe', city: 'Moscow', status: 'critical', type: 'threat' },
    { id: 3, top: '48%', left: '80%', region: 'East Asia', city: 'Beijing', status: 'warning', type: 'threat' },
    { id: 4, top: '58%', left: '71%', region: 'South Asia', city: 'Nashik, India', status: 'secure', type: 'secure', label: 'PhishGuard India HQ' },
    { id: 5, top: '78%', left: '30%', region: 'South America', city: 'São Paulo', status: 'warning', type: 'threat' },
    { id: 6, top: '40%', left: '46%', region: 'Western Europe', city: 'London', status: 'warning', type: 'threat' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const threatLocs = locations.filter(l => l.type === 'threat');
      const target = threatLocs[Math.floor(Math.random() * threatLocs.length)];
      const types = ['Spear Phishing', 'XSS Payload', 'DDoS Burst', 'Malware Sync', 'SSL Spoof'];
      
      const newLog = {
        id: Date.now(),
        time: new Date().toLocaleTimeString([], { hour12: false }),
        region: target.region,
        city: target.city,
        type: types[Math.floor(Math.random() * types.length)],
        score: Math.floor(Math.random() * 30) + 70,
        status: 'INTERCEPTED'
      };

      setLogs(prev => [newLog, ...prev.slice(0, 6)]);
      setAnalyzedCount(prev => prev + 1);
      setLiveThreats(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-8 space-y-6 min-h-[85vh] transition-colors duration-300 ${isFlashing ? 'bg-red-500/10' : ''}`}
    >
      {/* HUD Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl border-emerald-500/20 flex items-center justify-between overflow-hidden relative">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-emerald-500"><Shield size={80}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Global Node Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xl font-black text-emerald-500 italic tracking-tighter uppercase">Operational / Secure</span>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-3xl border-blue-500/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Neural Analysis Rate</p>
            <span className="text-3xl font-black text-white italic tracking-tighter tabular-nums">
              {analyzedCount.toLocaleString()}
            </span>
          </div>
          <Zap className="text-blue-500/30" size={32} />
        </div>

        <div className="glass p-6 rounded-3xl border-red-500/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Active Intercepts</p>
            <span className="text-3xl font-black text-red-500 italic tracking-tighter tabular-nums animate-pulse">
              {liveThreats}
            </span>
          </div>
          <AlertCircle className="text-red-500/30" size={32} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[650px]">
        {/* Main Command Map Layer */}
        <div className="lg:col-span-3 glass rounded-[3rem] relative overflow-hidden bg-[#020617] border-white/5">
          
          {/* HIGH-QUALITY VECTOR WORLD MAP */}
          <svg className="absolute inset-0 w-full h-full p-8 opacity-60 pointer-events-none" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g className="map-layer" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8">
              {/* Detailed Path Approximation for Hackathon Visuals */}
              <path d="M120,120 C140,110 180,105 220,115 C260,125 280,160 270,210 C260,260 240,290 220,310 C200,330 150,340 120,320 C90,300 100,200 120,120 Z" fill="rgba(15, 23, 42, 0.4)" /> {/* Americas */}
              <path d="M450,110 C480,100 520,100 550,120 C580,140 600,180 580,220 C560,260 520,290 480,280 C440,270 420,200 450,110 Z" fill="rgba(15, 23, 42, 0.4)" /> {/* Europe/Africa */}
              <path d="M600,120 C700,100 850,110 900,160 C950,210 920,300 850,350 C780,400 650,380 600,320 C550,260 550,180 600,120 Z" fill="rgba(15, 23, 42, 0.4)" /> {/* Asia/Oceania */}
              {/* Highlight India HQ Node Area */}
              <circle cx="710" cy="290" r="30" fill="rgba(16, 185, 129, 0.03)" stroke="rgba(16, 185, 129, 0.15)" strokeDasharray="4 4" />
            </g>
          </svg>

          {/* Cyber Grid Layer */}
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Radar className="text-emerald-500/[0.04] animate-spin-slow" size={600} />
          </div>

          {/* Geographic Labeling Nodes */}
          {locations.map((loc) => (
            <div 
              key={loc.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-crosshair z-20"
              style={{ top: loc.top, left: loc.left }}
              onMouseEnter={() => setHoveredNode(loc)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <div className="relative flex flex-col items-center">
                {/* Visual Node */}
                <div className={`w-3.5 h-3.5 rounded-full ${loc.type === 'secure' ? 'bg-emerald-500' : 'bg-red-500'} shadow-[0_0_20px_rgba(239,68,68,0.5)]`}>
                    <div className={`absolute inset-0 rounded-full animate-ping opacity-40 ${loc.type === 'secure' ? 'bg-emerald-400' : 'bg-red-400'}`}></div>
                </div>

                {/* Constant Label for India HQ */}
                {loc.type === 'secure' && (
                    <div className="mt-3 bg-emerald-500/5 backdrop-blur-sm border border-emerald-500/30 px-3 py-1 rounded-lg">
                        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.2em]">{loc.label}</span>
                    </div>
                )}

                {/* HUD Tooltip Component */}
                <AnimatePresence>
                  {hoveredNode?.id === loc.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: -50 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-full mb-4 z-50"
                    >
                      <div className="glass px-4 py-3 rounded-2xl border-white/10 shadow-2xl min-w-[160px] relative">
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0b1224] border-r border-b border-white/10 rotate-45"></div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`p-1.5 rounded-lg ${loc.type === 'secure' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                            {loc.type === 'secure' ? <ShieldCheck className="text-emerald-500" size={14}/> : <Crosshair className="text-red-500" size={14}/>}
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-white uppercase tracking-widest">{loc.city}</p>
                            <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{loc.region}</p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-slate-400">
                            <span>Threat Level</span>
                            <span className={loc.type === 'secure' ? 'text-emerald-500' : 'text-red-500'}>
                                {loc.type === 'secure' ? 'ZERO' : 'CRITICAL'}
                            </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* Forensic Intercept Sidebar */}
        <div className="lg:col-span-1 glass rounded-[3rem] border-white/5 flex flex-col overflow-hidden bg-slate-950/40">
          <div className="p-6 border-b border-white/5 bg-slate-900/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Terminal className="text-emerald-500" size={18} />
              <h3 className="text-xs font-black text-white tracking-widest uppercase">Live Forensic Log</h3>
            </div>
            <Search className="text-slate-600" size={14} />
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 transition-all cursor-default"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[8px] font-black text-slate-500 tabular-nums">{log.time}</span>
                    <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Intercepted</span>
                  </div>
                  <p className="text-[10px] font-bold text-white mb-2 uppercase tracking-tight">
                    {log.type}
                  </p>
                  <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-slate-500">
                    <MapPin size={10} className="text-red-500" />
                    <p className="text-[9px] font-black uppercase tracking-widest">
                        {log.city}, {log.region}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
