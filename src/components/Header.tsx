import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Cpu } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  activeView: 'home' | 'about';
  onViewChange: (view: 'home' | 'about') => void;
}

export default function Header({ onLoginClick, onRegisterClick, activeView, onViewChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', id: 'home' as const },
    { name: 'Sobre', id: 'about' as const },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || activeView === 'about' ? 'glass py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button 
          onClick={() => onViewChange('home')}
          className="flex items-center group"
        >
          <img 
            src="/input_file_3.png" 
            alt="EVA Logo" 
            className="h-12 md:h-16 object-contain group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onViewChange(link.id)}
              className={`text-sm font-bold uppercase tracking-widest transition-all hover:scale-105 ${
                activeView === link.id ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="h-4 w-px bg-white/10 mx-2" />
          <button
            onClick={onLoginClick}
            className="text-sm font-bold text-slate-400 hover:text-white transition-all hover:scale-105"
          >
            Entrar
          </button>
          <button
            onClick={onRegisterClick}
            className="px-8 py-3 rounded-full gradient-bg text-white text-sm font-bold hover:scale-105 transition-all shadow-lg shadow-purple-600/20"
          >
            Criar Conta
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 p-6 md:hidden flex flex-col gap-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onViewChange(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-lg font-bold uppercase tracking-widest transition-all ${
                    activeView === link.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
            
            <div className="h-px bg-white/10 w-full" />
            
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="w-full py-4 rounded-2xl border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
              >
                Entrar
              </button>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRegisterClick();
                }}
                className="w-full py-4 rounded-2xl gradient-bg text-white font-bold shadow-lg shadow-purple-600/20"
              >
                Criar Conta
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
