import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Send, Zap, Trash2, Cpu, MessageSquare, Terminal as TerminalIcon, Sparkles, RefreshCcw, AlertTriangle } from 'lucide-react';
import { chatWithAI } from '../services/api';

export default function Assistant() {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([
    { 
      role: 'ai', 
      text: 'Identity Authenticated. I am CyberGuard Agent-01. I am now powered by the Groq LPU engine for ultra-fast security analysis. How can I assist your investigation?' 
    }
  ]);

  const scrollRef = useRef(null);

  const quickActions = [
    "Analyze this header for spoofing.",
    "Explain Quishing (QR Phishing).",
    "Top 3 signs of a spear-phish.",
    "Is 'security-alert-github.io' safe"
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, error]);

  const handleSend = async (overrideMsg) => {
    const messageToSend = overrideMsg || input;
    if (!messageToSend.trim()) return;

    // Reset error state on new attempt
    setError(null);
    
    const userMsg = { role: 'user', text: messageToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const data = await chatWithAI(messageToSend);
      setMessages(prev => [...prev, { role: 'ai', text: data.bot_response }]);
    } catch (err) {
      console.error("Assistant Error:", err);
      setError("Neural Intercept Response: Neural link interrupted. Please verify your security clearance (API Key).");
    } finally {
      setIsTyping(false);
    }
  };

  const resetConnection = () => {
    setError(null);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[85vh] max-w-5xl mx-auto p-4 animate-in fade-in duration-700">
      
      {/* --- HEADER --- */}
      <div className="flex items-center justify-between mb-6 glass p-6 rounded-[2.5rem] border-emerald-500/10 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-500/20 p-3 rounded-2xl border border-emerald-500/30">
            <ShieldCheck className="text-emerald-500" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase">CyberGuard AI</h1>
            <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> 
              Groq LPU Engine Active
            </div>
          </div>
        </div>
        <button 
          onClick={() => { setMessages([messages[0]]); setError(null); }}
          className="text-slate-600 hover:text-red-500 transition-all p-3 hover:bg-red-500/10 rounded-2xl"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* --- MESSAGES AREA --- */}
      <div 
        ref={scrollRef}
        className="flex-1 glass rounded-[3rem] p-8 overflow-y-auto mb-4 custom-scrollbar space-y-6 shadow-inner border-white/5 bg-slate-950/20"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: msg.role === 'ai' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[10px] shadow-lg shrink-0 ${
                msg.role === 'ai' ? 'bg-emerald-500 text-slate-900 shadow-[0_0_15px_#10b981]' : 'bg-slate-800 text-white border border-white/10'
              }`}>
                {msg.role === 'ai' ? <Cpu size={18}/> : 'U'}
              </div>
              
              <div className={`p-5 rounded-3xl max-w-xl text-sm leading-relaxed shadow-xl border transition-all backdrop-blur-md ${
                msg.role === 'ai' 
                  ? 'bg-slate-900/40 border-white/5 rounded-tl-none text-slate-200' 
                  : 'bg-emerald-500 border-emerald-400 rounded-tr-none text-slate-950 font-bold'
              }`}>
                {msg.role === 'ai' && (
                  <div className="text-[9px] font-black uppercase tracking-widest mb-2 opacity-50 flex items-center gap-1">
                    <TerminalIcon size={10}/> Groq Neural Response
                  </div>
                )}
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <div className="flex gap-4 animate-pulse">
             <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
               <Sparkles size={18} className="text-emerald-500 animate-spin-slow" />
             </div>
             <div className="bg-slate-900/40 p-4 rounded-2xl rounded-tl-none border border-white/5 italic text-slate-500 text-xs flex gap-1 items-center">
               Interrogating security database<span className="animate-bounce">.</span><span className="animate-bounce delay-100">.</span><span className="animate-bounce delay-200">.</span>
             </div>
          </div>
        )}

        {/* PROFESSIONAL ERROR HUD */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass bg-red-500/5 border-red-500/20 p-8 rounded-[2.5rem] flex flex-col items-center text-center space-y-4 shadow-[0_0_30px_rgba(239,68,68,0.1)]"
          >
            <div className="bg-red-500/20 p-4 rounded-2xl border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                <AlertTriangle className="text-red-500" size={32} />
            </div>
            <div className="max-w-md">
                <p className="text-red-500 font-black text-xs uppercase tracking-widest mb-2">Neural Intercept Triggered</p>
                <p className="text-slate-300 text-sm leading-relaxed font-medium italic">
                    {error}
                </p>
            </div>
            <button 
                onClick={resetConnection}
                className="bg-red-500 hover:bg-red-400 text-white font-black px-8 py-3 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-[10px] tracking-widest"
            >
                <RefreshCcw size={14} /> RESET NEURAL CONNECTION
            </button>
          </motion.div>
        )}
      </div>

      {/* --- QUICK ACTIONS --- */}
      <div className="flex flex-wrap gap-2 mb-4 px-2">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => handleSend(action)}
            className="text-[10px] font-bold text-slate-400 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-400 transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.05)]"
          >
            {action}
          </button>
        ))}
      </div>

      {/* --- INPUT --- */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        <div className="relative flex gap-3">
            <input 
              className="flex-1 bg-slate-950/80 border border-white/5 rounded-[2.5rem] py-6 px-10 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all text-sm font-medium shadow-2xl backdrop-blur-xl" 
              placeholder="Query the CyberGuard Groq Analyst..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={!!error}
            />
            <button 
              onClick={() => handleSend()}
              disabled={!!error}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 p-5 rounded-full transition-all hover:scale-110 active:scale-90 shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center disabled:opacity-50"
            >
              <Send size={24} />
            </button>
        </div>
      </div>
    </div>
  );
}
