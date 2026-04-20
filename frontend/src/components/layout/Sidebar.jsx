import React from 'react';
import { LayoutDashboard, Search, ShieldCheck, Zap, Download } from 'lucide-react';

export default function Sidebar({ activePage, setActivePage }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'AI Scanner', icon: Search },
    { id: 'protection', label: 'Protection', icon: ShieldCheck },
    { id: 'assistant', label: 'AI Assistant', icon: Zap },
  ];

  return (
    <aside className="w-64 bg-[#0b1224] border-r border-white/5 p-6 flex flex-col h-full shadow-2xl">
      <div className="flex items-center gap-3 mb-10 text-emerald-500 font-black italic text-xl uppercase tracking-tighter">
        <ShieldCheck size={32} /> PhishGuard
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl font-bold text-sm transition-all ${
              activePage === item.id 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <item.icon size={18} /> {item.label}
          </button>
        ))}
      </nav>
      <button className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl font-black text-[10px] tracking-widest mt-auto shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
        DOWNLOAD EXTENSION
      </button>
    </aside>
  );
}