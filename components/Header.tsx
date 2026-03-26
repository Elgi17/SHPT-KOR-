
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/95 border-b-2 border-red-600 shadow-2xl backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-gradient-to-br from-white via-slate-100 to-zinc-200 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] group-hover:shadow-[0_0_25px_rgba(220,38,38,0.7)] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 border border-white/50 overflow-hidden relative">
            <div className="absolute inset-0 bg-red-600/5 group-hover:bg-red-600/10 transition-colors"></div>
            <img 
              src="https://img.icons8.com/fluency/512/graduation-cap.png" 
              alt="Logo" 
              className="w-full h-full object-contain p-2 relative z-10 drop-shadow-md group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
            Shpt Korçë
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-gray-300 hover:text-red-500 transition-colors font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full">Kreu</a>
          <a href="#programs" className="text-gray-300 hover:text-red-500 transition-colors font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full">Drejtimet</a>
          <a href="#about" className="text-gray-300 hover:text-red-500 transition-colors font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full">Rreth Nesh</a>
          <a href="#contact" className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg font-semibold hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] transform hover:-translate-y-0.5 transition-all">
            Aplikoni Tani
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
