import React, { useState } from 'react';
import { 
  LayoutDashboard, Search, ShieldCheck, Zap, 
  Microscope, Map, BarChart3, Bell, Sun, 
  Power, FileText 
} from 'lucide-react';

// --- COMPONENTS ---
import ScanResults from './scanner/ScanResults'; 
import StatsGrid from './components/dashboard/StatsGrid';
import RiskCircle from './components/dashboard/RiskCircle';
import LiveThreatFeed from './components/dashboard/LiveThreatFeed';
import Terminal from './components/dashboard/Terminal';

// --- PAGES ---
import TrainingLab from './pages/TrainingLab';
import Protection from './pages/Protection';
import ThreatMap from './pages/ThreatMap';
import Analytics from './pages/Analytics';
import Assistant from './pages/Assistant';
import Reports from './pages/Reports';

import { analyzeUrl } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [url, setUrl] = useState('');
  const [scanData, setScanData] = useState(null);
  const [isLockdown, setIsLockdown] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [importedEmail, setImportedEmail] = useState(null);

  const handleScan = async () => {
    if (!url) return;
    setIsScanning(true);
    try {
      const data = await analyzeUrl(url);
      setScanData(data);
      
      // DISPATCH EVENT FOR THREAT MAP SYNC
      if (data.status === 'Phishing' || (data.score && data.score > 70)) {
        window.dispatchEvent(new CustomEvent('phishingDetected'));
      }
    } catch (err) {
      console.error(err);
      alert("Backend is offline. Run 'python -m backend.main' on Port 8000.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleImportToLab = (email) => {
    setImportedEmail(email);
    setActiveTab('lab');
  };

  const menu = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'protection', label: 'Protection', icon: ShieldCheck },
    { id: 'map', label: 'Threat Map', icon: Map },
    { id: 'assistant', label: 'AI Assistant', icon: Zap }, 
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'lab', label: 'Training Lab', icon: Microscope },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-500 ${isLockdown ? 'bg-red-950/20' : 'bg-[#020617]'}`}>
      
      {/* SIDEBAR */}
      <aside className="w-72 border-r border-white/5 bg-[#0b1224] flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-10 p-2">
          <ShieldCheck className={isLockdown ? 'text-red-500' : 'text-emerald-500'} size={32} />
          <h1 className="font-black text-xl text-white tracking-tighter italic">PHISHGUARD AI</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {menu.map(item => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id)} 
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${activeTab === item.id ? 'glass text-emerald-400 neon-emerald' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18}/>
                <span className="font-bold text-sm tracking-tight">{item.label}</span>
              </div>
              {activeTab === item.id && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>}
            </button>
          ))}
          
          <button 
            onClick={() => setIsLockdown(!isLockdown)}
            className={`w-full mt-10 flex items-center gap-3 p-4 rounded-2xl border transition-all font-black text-[10px] tracking-widest ${isLockdown ? 'bg-red-500 text-white border-red-500 neon-red animate-pulse' : 'border-red-500/20 text-red-500 hover:bg-red-500/10'}`}
          >
            <Power size={18} /> {isLockdown ? 'DISABLE LOCKDOWN' : 'EMERGENCY LOCKDOWN'}
          </button>
        </nav>

        <div className="mt-auto border-t border-white/5 pt-6">
           <div className="glass p-4 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-slate-900 shadow-lg">HM</div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">HM</p>
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Admin</p>
              </div>
           </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-10 custom-scrollbar relative bg-[radial-gradient(circle_at_top_right,_#111827,_#020617)]">
        {isLockdown && (
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse z-50 shadow-[0_0_15px_#ef4444]"></div>
        )}

        {activeTab === 'dashboard' ? (
          <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Operations Command</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-2 h-2 rounded-full ${isLockdown ? 'bg-red-500 animate-ping' : 'bg-emerald-500 animate-pulse'}`}></div>
                  <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">
                    {isLockdown ? 'CRITICAL: Lockdown Active' : 'System Status: Secure'}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 text-slate-400">
                <Sun size={20} className="cursor-pointer hover:text-white" />
                <Bell size={20} className="cursor-pointer hover:text-white" />
              </div>
            </header>
            
            <StatsGrid />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-8">
                <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group">
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-1000"></div>
                  <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3 italic">
                    <Search className="text-emerald-500" size={22}/> Deep Scan Analysis
                  </h3>
                  <div className="flex gap-3 relative z-10">
                    <input 
                      className="flex-1 bg-slate-950/80 border border-white/5 rounded-2xl p-5 text-white outline-none focus:border-emerald-500/50 transition-all shadow-inner text-sm font-medium" 
                      placeholder="Analyze suspicious URL or domain..." 
                      value={url} 
                      onChange={e => setUrl(e.target.value)} 
                    />
                    <button 
                      onClick={handleScan} 
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-10 rounded-2xl shadow-lg neon-emerald hover:scale-105 active:scale-95 transition-all"
                    >
                      SCAN
                    </button>
                  </div>
                  {scanData && <ScanResults result={scanData} />}
                </div>
                <Terminal isLockdown={isLockdown} />
              </div>

              <div className="lg:col-span-1 space-y-6">
                <RiskCircle score={isLockdown ? 15 : 92}/>
                <LiveThreatFeed/>
              </div>
            </div>
          </div>
        ) : activeTab === 'assistant' ? (
          <Assistant />
        ) : activeTab === 'lab' ? (
          <TrainingLab importedEmail={importedEmail} setImportedEmail={setImportedEmail} />
        ) : activeTab === 'protection' ? (
          <Protection onImportToLab={handleImportToLab} />
        ) : activeTab === 'map' ? (
          <ThreatMap />
        ) : activeTab === 'analytics' ? (
          <Analytics />
        ) : (
          <Reports />
        )}

        <footer className="mt-16 py-8 border-t border-white/5 text-center">
            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.5em] mb-1">
                PhishGuard AI System v2.0
            </p>
            <p className="text-xs text-slate-400 font-medium italic">
                Developed and Created by <span className="text-emerald-500 font-bold not-italic">Hackminds Team</span>
            </p>
        </footer>
      </main>
    </div>
  );
}