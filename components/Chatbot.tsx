
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getGeminiResponse } from '../services/geminiService';

interface Message {
  role: 'bot' | 'user';
  text: string;
  time: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'bot', 
      text: "Përshëndetje! Unë jam **Asistenti i Shkollës Profesionale**. Gati për të ndërtuar të ardhmen tënde? 🚀\n\nMund të më pyesni për drejtimet, regjistrimin ose orarin mësimor.", 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { label: "Drejtimet 🛠️", q: "Cilat janë drejtimet kryesore?" },
    { label: "Regjistrimi 📝", q: "Si bëhen regjistrimet?" },
    { label: "Orari 📅", q: "Ku mund ta gjej orarin?" }
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const handleSend = async (forcedText?: string) => {
    const text = (forcedText || input).trim();
    if (!text || isLoading) return;
    
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text, time: currentTime }]);
    setInput('');
    setIsLoading(true);
    
    try {
      const response = await getGeminiResponse(text);
      setMessages(prev => [...prev, { role: 'bot', text: response, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Ndodhi një gabim.", time: "" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <span key={i} className="block mb-1.5 last:mb-0">
        {line.split(/(\*\*.*?\*\*)/g).map((part, j) => (
          part.startsWith('**') && part.endsWith('**') 
            ? <strong key={j} className="text-[#FF0000] font-bold">{part.slice(2, -2)}</strong> 
            : part
        ))}
      </span>
    ));
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] font-sans flex flex-col items-end pb-safe pr-safe">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-[calc(100vw-32px)] sm:w-[420px] h-[75vh] max-h-[650px] min-h-[450px] bg-zinc-950/80 backdrop-blur-3xl border border-white/10 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden mb-4 sm:mb-6 relative"
          >
            {/* Background Glows for Chatbot */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#FF0000]/20 rounded-full blur-[80px] animate-pulse"></div>
              <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[#CC0000]/15 rounded-full blur-[80px] animate-pulse delay-700"></div>
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[size:20px_20px]"></div>
            </div>

            {/* Header */}
            <div className="px-8 py-7 flex items-center justify-between relative z-30 border-b border-white/5 bg-white/5 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF0000] to-red-900 flex items-center justify-center shadow-lg shadow-red-500/20">
                    <i className="fas fa-robot text-white text-xl"></i>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-zinc-950 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="text-white font-black text-sm uppercase tracking-tighter">Asistenti SHPTK</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Aktiv Tani</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/10 transition-all active:scale-90"
              >
                <i className="fas fa-times text-sm"></i>
              </button>
            </div>

            {/* Chat History */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 no-scrollbar relative z-10">
              {messages.map((m, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} w-full`}
                >
                  <div className={`max-w-[85%] px-6 py-4 rounded-[28px] text-[14px] sm:text-[15px] leading-relaxed shadow-xl ${
                    m.role === 'user' 
                      ? 'bg-gradient-to-br from-[#FF0000] to-red-800 text-white font-medium rounded-tr-none shadow-red-500/20' 
                      : 'bg-zinc-900/60 backdrop-blur-md text-zinc-100 rounded-tl-none border border-white/10'
                  }`}>
                    {formatText(m.text)}
                  </div>
                  <span className="text-[8px] text-zinc-600 font-black mt-2 px-2 uppercase tracking-[0.2em]">{m.time}</span>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-zinc-900/40 backdrop-blur-md px-6 py-4 rounded-[22px] rounded-tl-none border border-white/10 flex gap-2">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                      className="w-1.5 h-1.5 bg-[#FF0000] rounded-full"
                    ></motion.div>
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-[#FF0000] rounded-full"
                    ></motion.div>
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-[#FF0000] rounded-full"
                    ></motion.div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 sm:p-8 pt-0 bg-transparent relative z-10 flex flex-col gap-5">
              {!isLoading && messages.length < 5 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {quickActions.map((btn, i) => (
                    <motion.button 
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSend(btn.q)}
                      className="shrink-0 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-[10px] font-black uppercase tracking-widest rounded-2xl border border-white/10 transition-all duration-300 shadow-lg backdrop-blur-md"
                    >
                      {btn.label}
                    </motion.button>
                  ))}
                </div>
              )}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#FF0000]/20 to-transparent blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 rounded-full"></div>
                <div className="relative flex gap-3 items-center w-full bg-zinc-900/80 backdrop-blur-xl p-2 rounded-full border border-white/5 transition-all focus-within:border-[#FF0000]/30 shadow-2xl">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Pyet asistentin..."
                    className="flex-1 bg-transparent px-5 py-3 text-[14px] outline-none text-white font-medium placeholder:text-zinc-600"
                  />
                  <motion.button 
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isLoading}
                    className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center transition-all disabled:opacity-20 shadow-[0_10px_20px_rgba(255,255,255,0.1)]"
                  >
                    <i className="fas fa-paper-plane text-sm"></i>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Launcher Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 md:w-20 md:h-20 rounded-[28px] md:rounded-[32px] flex items-center justify-center transition-all duration-500 shadow-[0_20px_50px_rgba(255,0,0,0.3)] relative overflow-hidden group ${
          isOpen ? 'bg-zinc-900 text-white' : 'bg-black text-white'
        }`}
      >
        {!isOpen && (
          <>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0000]/30 via-transparent to-transparent animate-pulse"></div>
            <div className="absolute -inset-2 bg-gradient-to-r from-[#FF0000] to-red-700 blur opacity-20 group-hover:opacity-50 transition-opacity duration-500 animate-[spin_6s_linear_infinite]"></div>
          </>
        )}
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.i 
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="fas fa-times text-xl md:text-2xl relative z-10"
            ></motion.i>
          ) : (
            <motion.div
              key="bot"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="relative z-10 flex flex-col items-center"
            >
              <i className="fas fa-robot text-2xl md:text-3xl"></i>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-black rounded-full"></span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      ` }} />
    </div>
  );
};

export default Chatbot;
