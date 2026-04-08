import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  onRegisterClick: () => void;
}

export default function CTA({ onRegisterClick }: CTAProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-600/20 rounded-full blur-[128px] -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden group"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/20 rounded-full blur-[96px] group-hover:scale-125 transition-transform duration-1000" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/20 rounded-full blur-[96px] group-hover:scale-125 transition-transform duration-1000" />
          
          <h2 className="text-3xl md:text-6xl font-display font-bold mb-6 md:mb-8 leading-[1.2] md:leading-[1.1] relative z-10">
            O futuro da sua empresa começa <span className="gradient-text">agora.</span>
          </h2>
          <p className="text-slate-400 text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed relative z-10">
            Não permita que processos obsoletos limitem seu crescimento. Implemente a EVA e transforme sua operação em uma máquina de escala automatizada.
          </p>
          <button 
            onClick={onRegisterClick}
            className="w-full sm:w-auto px-10 md:px-12 py-5 md:py-6 rounded-full gradient-bg text-white font-bold text-lg md:text-xl flex items-center justify-center gap-3 mx-auto hover:scale-105 transition-all shadow-[0_20px_50px_rgba(124,58,237,0.4)] group relative z-10"
          >
            Iniciar Transformação
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
