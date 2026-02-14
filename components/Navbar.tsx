
import React, { useState } from 'react';
import { View } from '../types';
import { Logo } from '../constants';

interface NavbarProps {
  navigateTo: (view: View) => void;
  currentView: View;
}

const Navbar: React.FC<NavbarProps> = ({ navigateTo, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-20 px-6">
      <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
        <button onClick={() => navigateTo('HOME')} className="flex items-center gap-3 group">
          <Logo size={40} className="group-hover:scale-105 transition-transform" />
          <span className="font-serif text-xl tracking-tight hidden sm:block">WILL GRIGSBY</span>
        </button>

        <div className="hidden md:flex gap-10 items-center">
          <button 
            onClick={() => navigateTo('GALLERY')} 
            className={`text-sm tracking-[0.2em] transition-colors ${currentView === 'GALLERY' ? 'brass-text' : 'hover:text-[#B5A642]'}`}
          >
            PORTFOLIO
          </button>
          <button 
            onClick={() => navigateTo('PORTAL')} 
            className={`text-sm tracking-[0.2em] transition-colors ${currentView === 'PORTAL' || currentView === 'VAULT' ? 'brass-text' : 'hover:text-[#B5A642]'}`}
          >
            CLIENT VAULT
          </button>
          <button 
            onClick={() => navigateTo('ADMIN')} 
            className="px-4 py-2 border brass-border brass-text text-xs tracking-widest hover:bg-[#B5A642] hover:text-white transition-all rounded-sm"
          >
            DARKROOM
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 glass animate-in slide-in-from-top flex flex-col p-6 gap-6">
          <button onClick={() => { navigateTo('GALLERY'); setIsOpen(false); }} className="text-left py-2 border-b border-white/10">PORTFOLIO</button>
          <button onClick={() => { navigateTo('PORTAL'); setIsOpen(false); }} className="text-left py-2 border-b border-white/10">CLIENT VAULT</button>
          <button onClick={() => { navigateTo('ADMIN'); setIsOpen(false); }} className="text-left py-2 border-b border-white/10">DARKROOM</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
