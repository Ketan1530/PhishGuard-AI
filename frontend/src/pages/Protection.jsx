import React, { useState, useEffect } from 'react';
import { ShieldAlert, Mail, Lock, CheckCircle2, Smartphone, Loader2, Search, ExternalLink, User } from 'lucide-react';
import { fetchGmail, analyzeUrl } from '../services/api';

export default function Protection({ onImportToLab }) {
  const [isConnected, setIsConnected] = useState(false);
  const [isLinking, setIsLinking] = useState(false);
  const [emails, setEmails] = useState([]);
  const [scanningId, setScanningId] = useState(null);

  const handleLinkGmail = () => {
    setIsLinking(true);
    // Simulated Google Sign-In Popup
    setTimeout(() => {
      setIsConnected(true);
      setIsLinking(false);
      alert("Account manasbramhankar@gmail.com successfully linked.");
      loadEmails();
    }, 2000);
  };

  const loadEmails = async () => {
    try {
      const data = await fetchGmail();
      setEmails(data);
    } catch (err) {
      console.error("Failed to fetch emails", err);
    }
  };

  const handleScanEmail = async (email) => {
    setScanningId(email.id);
    try {
      // Extracting domain from sender for analysis (mock logic)
      const domain = email.sender.split('@')[1].replace('>', '').split(' ')[0];
      const result = await analyzeUrl(`http://${domain}`);
      
      setEmails(prev => prev.map(e => {
        if (e.id === email.id) {
          return { ...e, status: result.status };
        }
        return e;
      }));
    } catch (err) {
      console.error("Scan failed", err);
    } finally {
      setScanningId(null);
    }
  };

  const handleAnalyzeInLab = (email) => {
    alert(`Transferring forensic data to Training Lab...`);
    onImportToLab(email);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20"><ShieldAlert className="text-red-500" size={32}/></div>
        <div>
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">Protection Center</h1>
          <p className="text-slate-500">Automatic background threat interceptor.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {/* Email Protection */}
        <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Mail size={100}/></div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold text-white">Gmail Integration</h3>
            {isConnected ? (
                <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-emerald-500/20">
                    <User size={12}/>
                    <span>Manas Bramhankar</span>
                </div>
            ) : (
                <span className="bg-yellow-500/10 text-yellow-500 text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest">Setup Needed</span>
            )}
          </div>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">Enable Al-monitoring for your inbox. We scan every incoming link and notify you before you click.</p>
          
          {!isConnected ? (
            <button 
                onClick={handleLinkGmail}
                disabled={isLinking}
                className="bg-emerald-500 text-slate-950 font-black px-10 py-4 rounded-2xl shadow-lg neon-emerald hover:scale-105 transition-all flex items-center gap-2"
            >
                {isLinking ? <Loader2 className="animate-spin" size={20}/> : <Smartphone size={20}/>}
                {isLinking ? 'CONNECTING...' : 'LINK ACCOUNT'}
            </button>
          ) : (
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> 
                    Syncing with manasbramhankar@gmail.com
                </div>
                <p className="text-[10px] text-slate-500 font-medium italic">Authenticated as Master Admin</p>
            </div>
          )}
        </div>

        {/* Mobile Protection */}
        <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Smartphone size={100}/></div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold text-white">SMS Watchdog</h3>
            <CheckCircle2 className="text-emerald-500" size={20} />
          </div>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">Real-time SMS & WhatsApp link analysis. Protects your mobile device from 'Smishing' attacks.</p>
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-widest"> <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Active & Monitoring </div>
        </div>
      </div>

      {/* Email Table Area */}
      {isConnected && (
        <div className="glass rounded-[2.5rem] overflow-hidden animate-in slide-in-from-bottom-10 duration-700">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-bold text-white flex items-center gap-2 italic">
                    <Mail className="text-emerald-500" size={20}/> Recent Incoming Intercepts
                </h3>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Scanned: {emails.length}</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-950/50">
                            <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Sender</th>
                            <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Subject</th>
                            <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                            <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {emails.map((email) => (
                            <tr key={email.id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                                <td className="p-6 text-sm font-bold text-slate-300">{email.sender}</td>
                                <td className="p-6 text-sm text-slate-400 italic">"{email.subject}"</td>
                                <td className="p-6">
                                    <span className={`text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${
                                        email.status === 'Safe' ? 'bg-emerald-500/10 text-emerald-500' :
                                        email.status === 'Phishing' ? 'bg-red-500/10 text-red-500 animate-pulse' :
                                        'bg-slate-800 text-slate-400'
                                    }`}>
                                        {email.status}
                                    </span>
                                </td>
                                <td className="p-6 text-right">
                                    <div className="flex items-center gap-2 justify-end">
                                      <button 
                                          onClick={() => handleScanEmail(email)}
                                          disabled={scanningId === email.id}
                                          className="bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-emerald-500 font-bold text-[10px] px-4 py-2 rounded-xl transition-all flex items-center gap-2"
                                      >
                                          {scanningId === email.id ? <Loader2 size={12} className="animate-spin"/> : <Search size={12}/>}
                                          {scanningId === email.id ? 'ANALYZING...' : 'SCAN'}
                                      </button>
                                      <button 
                                          onClick={() => handleAnalyzeInLab(email)}
                                          className="bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-400 font-bold text-[10px] px-4 py-2 rounded-xl transition-all flex items-center gap-2 border border-white/5"
                                      >
                                          <ExternalLink size={12}/> LAB
                                      </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      )}
    </div>
  );
}
