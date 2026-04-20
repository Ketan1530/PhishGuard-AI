import React, { useRef, useState } from 'react';
import { 
  FileText, Download, ShieldCheck, ShieldAlert, 
  Mail, Calendar, User, Lock, Printer, Loader2 
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Reports() {
  const reportRef = useRef();
  const [isGenerating, setIsGenerating] = useState(false);

  // --- MOCK AUDIT DATA ---
  const stats = {
    totalScans: 154,
    threatsDetected: 12,
    protectionLevel: 98.4,
    auditId: "PG-2026-X882",
    date: "April 20, 2026"
  };

  const recentLogs = [
    { sender: "admin@college-edu-portal.top", subject: "Urgent: Attendance Missing", verdict: "PHISHING", risk: "CRITICAL" },
    { sender: "manager@aialley.ai", subject: "Weekly Internship Sync", verdict: "SAFE", risk: "ZERO" },
    { sender: "security-noreply@github-alert.io", subject: "Potential API Key Leak", verdict: "PHISHING", risk: "HIGH" },
    { sender: "system@contextflow.ai", subject: "New Feature Success", verdict: "SAFE", risk: "ZERO" },
    { sender: "logistics@7vogue.in", subject: "New Order Alert #4402", verdict: "SAFE", risk: "ZERO" },
  ];

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    const element = reportRef.current;
    
    // Add temporary print-friendly styles
    element.classList.add('pdf-mode');
    
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff"
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`PhishGuard_Audit_ManasBramhankar_${new Date().getTime()}.pdf`);
    
    element.classList.remove('pdf-mode');
    setIsGenerating(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10 animate-in fade-in duration-700">
      
      {/* 1. CONTROL HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Executive Audit Suite</h2>
          <p className="text-slate-500 text-sm mt-1">Generate ISO-compliant forensic security reports.</p>
        </div>
        <button 
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className="bg-emerald-500 text-slate-950 font-black px-8 py-4 rounded-2xl shadow-lg neon-emerald hover:scale-105 transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
        >
          {isGenerating ? <Loader2 className="animate-spin" size={20}/> : <ShieldCheck size={20} />}
          {isGenerating ? 'GENERATING AUDIT...' : 'DOWNLOAD PDF REPORT'}
        </button>
      </div>

      {/* 2. THE REPORT CONTAINER (A4 Style) */}
      <div className="flex justify-center">
        <div 
          ref={reportRef}
          className="bg-slate-900 border border-white/5 rounded-[2.5rem] w-full max-w-[800px] shadow-2xl overflow-hidden report-container"
        >
          {/* Internal Print Style Overrides */}
          <style>{`
            .pdf-mode { background: white !important; color: black !important; padding: 40px !important; border: none !important; border-radius: 0 !important; }
            .pdf-mode .text-white { color: black !important; }
            .pdf-mode .text-slate-500 { color: #64748b !important; }
            .pdf-mode .glass { background: #f8fafc !important; border: 1px solid #e2e8f0 !important; color: black !important; }
            .pdf-mode .bg-slate-950 { background: #f1f5f9 !important; }
            .pdf-mode .watermark { display: block !important; }
          `}</style>

          {/* REPORT HEADER */}
          <div className="p-10 border-b border-white/5 flex justify-between items-start relative overflow-hidden bg-slate-950/50">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 opacity-[0.03] text-red-500 text-7xl font-black rotate-[-15deg] uppercase pointer-events-none watermark hidden">CONFIDENTIAL</div>
            <div>
              <div className="flex items-center gap-2 mb-6">
                <ShieldCheck className="text-emerald-500" size={32}/>
                <h1 className="font-black text-2xl text-white tracking-tighter italic">PHISHGUARD AI</h1>
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Audit Status: FINALIZED / VERIFIED</p>
              <p className="text-xs text-slate-400 font-bold mt-1">ID: {stats.auditId}</p>
            </div>
            <div className="text-right">
              <h3 className="text-white font-black text-lg uppercase leading-none">Security Audit Report</h3>
              <p className="text-slate-500 text-xs font-bold mt-1">{stats.date}</p>
              <div className="mt-6 flex flex-col items-end gap-1">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                    <User size={12} className="text-emerald-500"/> Manas Hitendra Bramhankar
                </div>
                <p className="text-[10px] text-slate-500 italic">Chief Security Intern (B.Tech 3rd Year)</p>
              </div>
            </div>
          </div>

          {/* STATS GRID */}
          <div className="p-10 grid grid-cols-3 gap-6">
             <div className="glass p-6 rounded-3xl text-center border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Scans</p>
                <p className="text-3xl font-black text-white italic tracking-tighter">{stats.totalScans}</p>
             </div>
             <div className="glass p-6 rounded-3xl text-center border-red-500/20 bg-red-500/5">
                <p className="text-[10px] font-black text-red-500/70 uppercase tracking-widest mb-2">Threats Blocked</p>
                <p className="text-3xl font-black text-red-500 italic tracking-tighter">{stats.threatsDetected}</p>
             </div>
             <div className="glass p-6 rounded-3xl text-center border-emerald-500/20 bg-emerald-500/5">
                <p className="text-[10px] font-black text-emerald-500/70 uppercase tracking-widest mb-2">Protection Level</p>
                <p className="text-3xl font-black text-emerald-500 italic tracking-tighter">{stats.protectionLevel}%</p>
             </div>
          </div>

          {/* LOG TABLE */}
          <div className="px-10 pb-10">
             <div className="flex items-center gap-3 mb-6">
                <Mail className="text-slate-500" size={18}/>
                <h4 className="text-xs font-black text-white uppercase tracking-widest italic">Forensic Intercept Log (Recent)</h4>
             </div>
             <div className="rounded-2xl border border-white/5 overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-950 text-slate-500 font-black uppercase tracking-widest">
                        <tr>
                            <th className="p-4">Sender</th>
                            <th className="p-4">Subject</th>
                            <th className="p-4 text-right">Verdict</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-300">
                        {recentLogs.map((log, i) => (
                            <tr key={i} className="border-t border-white/5 bg-white/[0.01]">
                                <td className="p-4 font-bold">{log.sender}</td>
                                <td className="p-4 italic text-slate-400">"{log.subject}"</td>
                                <td className={`p-4 font-black text-right ${log.verdict === 'PHISHING' ? 'text-red-500' : 'text-emerald-500'}`}>
                                    {log.verdict}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          </div>

          {/* AI ASSESSMENT */}
          <div className="p-10 pt-0">
             <div className="glass p-8 rounded-[2rem] border-blue-500/20 bg-blue-500/5">
                <div className="flex items-center gap-3 mb-4">
                    <Lock className="text-blue-400" size={20}/>
                    <h4 className="text-xs font-black text-white uppercase tracking-widest">CyberGuard Neural Assessment</h4>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed italic">
                    "User posture is currently **STABLE**. The high detection rate in Academic and Developer categories suggests targeted spear-phishing campaigns. PhishGuard recommends immediate rotation of Gemini/Groq API keys and enabling 2FA for 'manasbramhankar@gmail.com' to maintain the 98.4% protection threshold."
                </p>
             </div>
          </div>

          {/* FOOTER */}
          <div className="p-10 pt-0 text-center">
             <div className="flex items-center justify-center gap-2 text-[8px] font-black text-slate-600 uppercase tracking-[0.5em]">
                <ShieldCheck size={10}/> PhishGuard AI Systems • Forensic Audit Engine v2.0
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
