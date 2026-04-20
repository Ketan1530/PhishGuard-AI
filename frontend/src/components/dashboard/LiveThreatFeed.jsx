import React from 'react';

export default function ThreatFeed() {
  const threats = [
    { id: 1, site: 'paypa1-security.com', status: 'Blocked', time: '2m ago' },
    { id: 2, site: 'bit-login-auth.net', status: 'Isolated', time: '15m ago' },
  ];

  return (
    <div className="bg-[#0b1224]/50 border border-white/5 p-6 rounded-[2.5rem]">
      <h3 className="text-slate-500 font-black text-[10px] uppercase tracking-widest mb-6">Recent Threats</h3>
      <div className="space-y-4">
        {threats.map(t => (
          <div key={t.id} className="p-4 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
            <div>
              <p className="text-xs font-bold text-white">{t.site}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">{t.time}</p>
            </div>
            <span className="text-[9px] bg-red-500/10 text-red-500 px-2 py-1 rounded-md font-black uppercase italic">
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}