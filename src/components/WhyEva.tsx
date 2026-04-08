import { motion } from 'motion/react';
import { ShieldCheck, Zap, Rocket, CheckCircle2 } from 'lucide-react';

export default function WhyEva() {
  const reasons = [
    {
      icon: Zap,
      title: "Velocidade de Execução",
      desc: "A EVA processa informações e delega tarefas em milissegundos, garantindo que sua equipe nunca fique parada esperando por ordens."
    },
    {
      icon: ShieldCheck,
      title: "Segurança de Dados",
      desc: "Toda a sua estratégia empresarial é protegida por criptografia de nível bancário. Seus dados são sua maior vantagem competitiva."
    },
    {
      icon: Rocket,
      title: "Escalabilidade Ilimitada",
      desc: "Cresça sua operação sem aumentar a complexidade. A EVA escala com você, mantendo o mesmo nível de excelência em qualquer tamanho."
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-6xl font-display font-bold mb-4 md:mb-6 leading-tight">Por que escolher a <span className="gradient-text">EVA?</span></h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto px-4">
            Não somos apenas mais uma ferramenta de gestão. Somos a evolução da produtividade empresarial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 hover:border-purple-500/50 transition-all group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-purple-600/10 flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                <reason.icon className="w-6 h-6 md:w-8 md:h-8 text-purple-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{reason.title}</h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 glass p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 md:space-y-4">
            <h4 className="text-xl md:text-2xl font-bold text-white">Pronto para transformar sua gestão?</h4>
            <p className="text-slate-400 text-sm md:text-base">Junte-se a centenas de empresas que já escalaram com a EVA.</p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-3 md:gap-4">
            {["Gestão de Equipe", "Agenda Inteligente", "Metas OKR", "Insights de IA"].map((tag) => (
              <div key={tag} className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs font-bold text-slate-300">
                <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-emerald-400" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
