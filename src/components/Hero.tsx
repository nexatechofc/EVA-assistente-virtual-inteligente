import { motion } from 'motion/react';
import { ArrowRight, Users, Star } from 'lucide-react';

interface HeroProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export default function Hero({ onLoginClick, onRegisterClick }: HeroProps) {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[128px] -z-10" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] -z-10" 
      />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em]">
            Inteligência Operacional de Elite
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 md:mb-8 max-w-5xl leading-[1.1] md:leading-[0.9]"
        >
          Sua Empresa no <span className="gradient-text">Piloto Automático</span> com a EVA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mb-10 md:mb-12 leading-relaxed px-4 sm:px-0"
        >
          A EVA é a inteligência estratégica definitiva para CEOs, Empresários, Gestores e Estudantes. Gerencie sua equipe, agenda e metas enquanto você foca no que realmente importa: escalar seu sucesso.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-16 md:mb-20 w-full sm:w-auto px-6 sm:px-0"
        >
          <button 
            onClick={onRegisterClick}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-full gradient-bg text-white font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-2xl shadow-purple-600/40 group"
          >
            Começar Agora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onLoginClick}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-full glass text-white font-bold hover:bg-white/10 transition-all hover:scale-105"
          >
            Acessar Plataforma
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`https://picsum.photos/seed/user${i}/100/100`}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-slate-950"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className="flex text-yellow-500">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p>
              <span className="text-white font-bold">+2.000 pessoas</span> já utilizam a EVA
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
