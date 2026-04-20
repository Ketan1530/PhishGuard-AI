import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Target, Trophy, Info, AlertTriangle, 
  CheckCircle2, Mail, ExternalLink, Smartphone, 
  QrCode, Zap, MousePointer2, ChevronRight
} from 'lucide-react';

// --- SIMULATION DATA ---
const SIMULATION_DATA = {
  id: "sim-01",
  title: "The Streetwear Trap",
  sender: "7 Vogue Logistics <shipping@7-vogue-offers.shop>",
  subject: "ACTION REQUIRED: Your order #4402 is held at Nashik Hub",
  body: `Hi Manas, 
  
We noticed a suspicious delivery address for your Gen-Z oversized collection. Your package is currently LOCKED. 

To avoid a permanent return-to-sender, you must verify your identity within 2 hours.`,
  cta: "VERIFY IDENTITY NOW",
  hotspots: [
    { 
      id: 1, 
      top: "12%", left: "10%", 
      type: "Spoofed Domain", 
      insight: "The domain '7-vogue-offers.shop' is a TLD (.shop) often used for disposable phishing sites. Official sites use .com or .in." 
    },
    { 
      id: 2, 
      top: "45%", left: "70%", 
      type: "False Urgency", 
      insight: "Phrases like 'LOCKED' and '2 hours' are classic social engineering tactics designed to make you act without thinking." 
    },
    { 
      id: 3, 
      top: "80%", left: "40%", 
      type: "Malicious Redirect", 
      insight: "Hovering over this button would reveal a URL pointing to a credential harvester, not 7vogue.in." 
    }
  ]
};

const QUIZ_DATA = [
  {
    question: "What is 'Quishing' in modern social engineering?",
    options: ["Quiet Phishing", "QR Code Phishing", "Quick SMS Phishing"],
    answer: 1,
    insight: "Quishing uses malicious QR codes to bypass traditional email filters."
  },
  {
    question: "A text says your bank account is locked. It's from a random number. This is:",
    options: ["Vishing", "Smishing", "Whaling"],
    answer: 1,
    insight: "Smishing is Phishing via SMS. Banks will never ask for credentials via text."
  }
];

import { fetchGmail, analyzeUrl } from '../services/api';

export default function TrainingLab({ importedEmail, setImportedEmail }) {
  const [trustScore, setTrustScore] = useState(25);
  const [discoveredHotspots, setDiscoveredHotspots] = useState([]);
  const [activeInsight, setActiveInsight] = useState(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [forensicData, setForensicData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // 1. Personalized Lesson Logic
  React.useEffect(() => {
    if (importedEmail && !forensicData) {
      handleDeepAnalysis();
    }
  }, [importedEmail]);

  const handleDeepAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      // Content for Groq to analyze
      const content = `Sender: ${importedEmail.sender}\nSubject: ${importedEmail.subject}`;
      const data = await analyzeUrl(content, 'training');
      setForensicData(data);
    } catch (err) {
      console.error("Deep analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentEmail = importedEmail || SIMULATION_DATA;
  
  // Map red_flags from AI to the hotspot UI
  const hotspots = forensicData ? forensicData.red_flags.map((flag, i) => ({
    id: i + 100, // unique id
    type: "AI Detection",
    insight: flag.reason,
    quote: flag.quote,
    top: `${20 + (i * 25)}%`, // Distributed vertically
    left: "50%"
  })) : SIMULATION_DATA.hotspots;

  const handleHotspotClick = (hotspot) => {
    if (!discoveredHotspots.includes(hotspot.id)) {
      setDiscoveredHotspots([...discoveredHotspots, hotspot.id]);
      setTrustScore(prev => Math.min(100, prev + 15));
    }
    setActiveInsight(hotspot);
  };

  const handleQuizAnswer = (idx) => {
    if (idx === QUIZ_DATA[quizStep].answer) {
      setTrustScore(prev => Math.min(100, prev + 20));
    }
    if (quizStep < QUIZ_DATA.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const getRank = () => {
    if (trustScore < 40) return { label: "Novice Defender", color: "text-slate-400", border: "border-slate-800" };
    if (trustScore < 80) return { label: "Guardian", color: "text-emerald-400", border: "border-emerald-500/30" };
    return { label: "Security Elite", color: "text-cyan-400", border: "border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]" };
  };

  const rank = getRank();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-1000">
      
      {/* 1. PROGRESS HUD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-8 rounded-[3rem] border-white/5 flex items-center justify-between overflow-hidden relative group">
          <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:rotate-12 transition-transform duration-1000"><Shield size={180}/></div>
          <div className="relative z-10 w-full">
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Current Trust Rating</p>
                <h2 className={`text-4xl font-black italic tracking-tighter ${rank.color}`}>{rank.label}</h2>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black text-white italic">{trustScore}%</span>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${trustScore}%` }} 
                className={`h-full rounded-full bg-gradient-to-r from-emerald-600 to-cyan-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]`}
              />
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-[3rem] border-white/5 flex flex-col items-center justify-center text-center">
          <Trophy className="text-yellow-500 mb-2 animate-bounce" size={32} />
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Achievements</p>
          <p className="text-xl font-black text-white italic">{discoveredHotspots.length} Intercepts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. THE SIMULATOR (Left/Center) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3 ml-4">
            <Target className="text-red-500" size={20} />
            <h3 className="font-black text-white uppercase tracking-widest italic">Simulation: Spot the Phish</h3>
          </div>
          
          <div className="relative glass rounded-[3.5rem] border-white/10 bg-white/[0.02] overflow-hidden shadow-2xl">
            {/* Fake Browser UI */}
            <div className="bg-slate-900/50 p-4 border-b border-white/5 flex items-center gap-2">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20"></div>
                </div>
                <div className="mx-auto bg-slate-950/50 px-6 py-1 rounded-full border border-white/5 text-[10px] text-slate-500 font-mono italic">
                    https://mail.secure-inbox.com/view/sim-01
                </div>
            </div>

            <div className="p-10 space-y-6 relative">
               <div className="space-y-1">
                 <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">From: <span className="text-slate-300 normal-case">{SIMULATION_DATA.sender}</span></p>
                 <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Subject: <span className="text-white italic normal-case">"{SIMULATION_DATA.subject}"</span></p>
               </div>
               
               <div className="pt-6 border-t border-white/5 text-slate-400 leading-relaxed font-medium relative">
                 {isAnalyzing ? (
                   <div className="flex flex-col items-center justify-center py-10 space-y-4">
                     <Zap className="text-emerald-500 animate-bounce" size={32} />
                     <p className="text-xs font-black text-emerald-500 uppercase tracking-widest">Neural Forensic Scan in Progress...</p>
                   </div>
                 ) : (
                   <>
                     {currentEmail.body ? currentEmail.body.split('\n').map((line, i) => <p key={i} className="mb-4">{line}</p>) : SIMULATION_DATA.body.split('\n').map((line, i) => <p key={i} className="mb-4">{line}</p>)}
                   </>
                 )}
               </div>

               <div className="pt-4">
                 <button className="bg-red-500/10 border border-red-500/20 text-red-500 font-black px-10 py-4 rounded-2xl tracking-widest text-xs">
                   {currentEmail.cta || SIMULATION_DATA.cta}
                 </button>
               </div>

               {/* 3. CLICKABLE HOTSPOTS */}
               {!isAnalyzing && hotspots.map((hs) => (
                 <motion.button
                   key={hs.id}
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   onClick={() => handleHotspotClick(hs)}
                   style={{ top: hs.top, left: hs.left }}
                   className={`absolute group p-2 rounded-full transition-all duration-500 z-30 ${
                    discoveredHotspots.includes(hs.id) ? 'bg-emerald-500 shadow-[0_0_20px_#10b981]' : 'bg-red-500 animate-pulse'
                   }`}
                 >
                   <MousePointer2 className="text-white" size={16} />
                   <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-white"></div>
                 </motion.button>
               ))}
            </div>
          </div>
        </div>

        {/* 4. FORENSIC INSIGHTS & QUIZ (Right) */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 ml-4">
            <Zap className="text-cyan-400" size={20} />
            <h3 className="font-black text-white uppercase tracking-widest italic">Neural Insights</h3>
          </div>

          <AnimatePresence mode="wait">
            {activeInsight ? (
              <motion.div 
                key={activeInsight.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-[3rem] border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden"
              >
                <div className="absolute -top-4 -right-4 text-emerald-500/10"><Info size={120}/></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-emerald-500 rounded-xl"><CheckCircle2 className="text-slate-900" size={18}/></div>
                  <h4 className="text-sm font-black text-emerald-400 uppercase tracking-widest">Forensic Detail</h4>
                </div>
                <p className="text-white font-bold text-lg mb-2 italic">"{activeInsight.type}"</p>
                <p className="text-slate-400 text-sm leading-relaxed">{activeInsight.insight}</p>
              </motion.div>
            ) : (
              <div className="glass p-8 rounded-[3rem] border-white/5 text-center flex flex-col items-center justify-center h-48 opacity-50 italic">
                <p className="text-slate-500 text-sm">Click the pulsing red icons in the email to analyze threat vectors.</p>
              </div>
            )}
          </AnimatePresence>

          {/* QUIZ MODULE */}
          <div className="glass rounded-[3rem] border-white/5 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Smartphone className="text-cyan-400" size={18}/>
                    <h3 className="text-[10px] font-black text-white uppercase tracking-widest">Security Sprint</h3>
                </div>
                {!quizComplete && <span className="text-[10px] font-bold text-slate-500 uppercase">{quizStep + 1}/{QUIZ_DATA.length}</span>}
            </div>
            
            <div className="p-8 min-h-[250px] flex flex-col justify-center">
              {!quizComplete ? (
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={quizStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <p className="text-white font-bold text-sm leading-relaxed tracking-tight italic">
                      "{QUIZ_DATA[quizStep].question}"
                    </p>
                    <div className="space-y-3">
                      {QUIZ_DATA[quizStep].options.map((opt, i) => (
                        <button 
                          key={i} 
                          onClick={() => handleQuizAnswer(i)}
                          className="w-full text-left p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all text-xs text-slate-400 font-bold group flex items-center justify-between"
                        >
                          {opt}
                          <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="text-center space-y-4">
                   <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <Trophy className="text-emerald-400" size={32}/>
                   </div>
                   <h4 className="text-xl font-black text-white italic tracking-tighter uppercase">Sprint Complete</h4>
                   <p className="text-xs text-slate-500 font-bold leading-relaxed">Neural pathways reinforced. Your trust score has been boosted.</p>
                   <button onClick={() => {setQuizStep(0); setQuizComplete(false);}} className="text-[10px] font-black text-emerald-400 uppercase tracking-widest hover:underline mt-4">Retake Drill</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
