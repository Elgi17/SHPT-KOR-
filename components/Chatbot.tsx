
import React, { useState, useRef, useEffect } from 'react';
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
            ? <strong key={j} className="text-red-500 font-bold">{part.slice(2, -2)}</strong> 
            : part
        ))}
      </span>
    ));
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] font-sans flex flex-col items-end pb-safe pr-safe">
      {isOpen && (
        <div className="w-[calc(100vw-32px)] sm:w-[420px] h-[75vh] max-h-[650px] min-h-[450px] bg-zinc-950/90 backdrop-blur-2xl border border-white/10 rounded-[35px] sm:rounded-[45px] shadow-[0_0_40px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden mb-4 sm:mb-6 relative animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
          
          {/* Background Glows for Chatbot */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-red-600/20 rounded-full blur-[60px] animate-pulse"></div>
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-orange-600/20 rounded-full blur-[60px] animate-pulse delay-700"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
          </div>

          {/* Header */}
          <div className="px-8 py-6 flex items-center justify-between relative z-30">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
              <span className="text-[11px] text-zinc-400 font-black uppercase tracking-[0.2em]">
                Asistenti i Shkollës Profesionale
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
              <i className="fas fa-times text-sm"></i>
            </button>
          </div>

          {/* Chat History */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar relative z-10">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} w-full animate-in slide-in-from-bottom-4 duration-500`}>
                <div className={`max-w-[85%] px-6 py-4 rounded-[28px] text-[15px] leading-relaxed shadow-lg ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-red-600 to-orange-600 text-white font-medium rounded-tr-none shadow-red-900/20' 
                    : 'bg-zinc-900/80 backdrop-blur-md text-zinc-100 rounded-tl-none border border-white/10'
                }`}>
                  {formatText(m.text)}
                </div>
                <span className="text-[9px] text-zinc-600 font-bold mt-2 px-2 uppercase tracking-widest">{m.time}</span>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900/50 px-6 py-4 rounded-[22px] rounded-tl-none border border-white/10 flex gap-1.5 animate-pulse">
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-8 pt-0 bg-transparent relative z-10 flex flex-col gap-4">
            {!isLoading && messages.length < 3 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {quickActions.map((btn, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(btn.q)}
                    className="shrink-0 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-[11px] font-bold uppercase tracking-widest rounded-full border border-white/10 transition-all duration-300 shadow-lg backdrop-blur-md"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-4 items-center w-full">
              <div className="flex-1 flex gap-2 bg-zinc-900/80 p-1.5 rounded-full border border-white/5 transition-all focus-within:border-white/20 shadow-inner">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Shkruaj..."
                  className="flex-1 bg-transparent px-5 py-3 text-[14px] outline-none text-white font-medium"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="w-11 h-11 bg-white text-black rounded-full flex items-center justify-center transition-all active:scale-90 disabled:opacity-10 shadow-lg"
                >
                  <i className="fas fa-arrow-up text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Launcher Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-700 transform hover:scale-110 active:scale-90 border border-white/10 shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:shadow-[0_0_40px_rgba(220,38,38,0.6)] relative overflow-hidden group ${
          isOpen ? 'bg-zinc-900 text-white' : 'bg-gradient-to-br from-zinc-900 to-black text-white'
        }`}
      >
        {!isOpen && (
          <>
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 via-orange-600/20 to-transparent animate-pulse"></div>
            <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-orange-600 blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-[spin_4s_linear_infinite]"></div>
          </>
        )}
        <i className={`fas ${isOpen ? 'fa-times text-xl md:text-2xl' : 'fa-robot text-2xl md:text-3xl'} relative z-10 group-hover:scale-110 transition-transform duration-500`}></i>
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      ` }} />
    </div>
  );
};

export default Chatbot;
