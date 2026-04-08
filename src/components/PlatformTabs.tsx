import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, Sparkles, TrendingUp, ShieldCheck, 
  LayoutDashboard, Users2, CalendarDays, Target, 
  Search, MessageSquareCode, BellRing, ShieldAlert, 
  Zap, BarChart3, ClipboardList, Rocket,
  Briefcase, BarChart2, GraduationCap
} from 'lucide-react';

const features = [
  { icon: ClipboardList, title: 'Distribuição Inteligente', desc: 'A EVA analisa as habilidades da sua equipe e delega tarefas automaticamente para quem entrega melhor e mais rápido.', color: 'text-blue-400' },
  { icon: Users2, title: 'Gestão de Alta Performance', desc: 'Acompanhe a produtividade em tempo real com métricas precisas. Identifique gargalos antes que eles se tornem prejuízos.', color: 'text-purple-400' },
  { icon: BarChart3, title: 'Monitoramento 360º', desc: 'Visualize cada engrenagem da sua empresa em um dashboard executivo que mostra a verdade por trás dos números.', color: 'text-pink-400' },
  { icon: CalendarDays, title: 'Agenda Estratégica', desc: 'Chega de reuniões inúteis. A EVA organiza seus compromissos focando no que realmente traz retorno financeiro.', color: 'text-emerald-400' },
  { icon: Target, title: 'Metas Implacáveis', desc: 'Transforme sua visão em realidade com OKRs dinâmicos e planos de ação que não deixam ninguém ficar parado.', color: 'text-orange-400' },
  { icon: LayoutDashboard, title: 'Controle Total', desc: 'Tenha o poder de decisão na palma da sua mão com indicadores de desempenho atualizados a cada segundo.', color: 'text-indigo-400' },
  { icon: MessageSquareCode, title: 'Comunicação Unificada', desc: 'Centralize todas as interações da equipe em um canal seguro, eliminando ruídos e perda de informações críticas.', color: 'text-cyan-400' },
  { icon: ShieldAlert, title: 'Previsão de Riscos', desc: 'A IA detecta padrões de atraso ou falhas operacionais e te avisa antes mesmo de acontecerem.', color: 'text-rose-400' },
  { icon: Search, title: 'Busca Semântica', desc: 'Encontre qualquer documento, tarefa ou histórico de conversa instantaneamente com nossa busca inteligente.', color: 'text-amber-400' },
];

const benefits = [
  { icon: Zap, title: 'Liberdade de Tempo', desc: 'Recupere até 15 horas semanais eliminando microgerenciamento e tarefas repetitivas que drenam sua energia.', color: 'bg-blue-500' },
  { icon: ShieldCheck, title: 'Segurança Blindada', desc: 'Seus dados e processos protegidos por criptografia de ponta, garantindo que sua estratégia permaneça apenas sua.', color: 'bg-purple-500' },
  { icon: Rocket, title: 'Escalabilidade Real', desc: 'Prepare sua empresa para crescer 10x sem precisar contratar mais gestores. A EVA escala com o seu sucesso.', color: 'bg-pink-500' },
  { icon: Sparkles, title: 'Cultura de Excelência', desc: 'Instale um padrão de qualidade superior em toda a equipe através de processos claros e feedbacks automáticos.', color: 'bg-indigo-500' },
  { icon: TrendingUp, title: 'Lucratividade Máxima', desc: 'Reduza custos operacionais em até 30% otimizando recursos e eliminando o desperdício de tempo humano.', color: 'bg-emerald-500' },
  { icon: BellRing, title: 'Paz de Espírito', desc: 'Durma tranquilo sabendo que a EVA está vigiando cada detalhe da sua operação, 24 horas por dia, 7 dias por semana.', color: 'bg-orange-500' },
];

export default function PlatformTabs({ initialTab = 'about' }: { initialTab?: string }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs = [
    { id: 'about', label: 'Sobre a EVA' },
    { id: 'features', label: 'Funcionalidades' },
    { id: 'benefits', label: 'Benefícios' },
    { id: 'target', label: 'Para quem é' },
  ];

  return (
    <section id="platform-details" className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 md:mb-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 md:px-8 py-2 md:py-3 rounded-full text-xs md:text-sm font-bold transition-all relative ${
                activeTab === tab.id 
                  ? 'text-white' 
                  : 'text-slate-400 hover:text-white glass'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 gradient-bg rounded-full -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px] md:min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
              >
                <div className="relative order-2 md:order-1">
                  <div className="aspect-square rounded-3xl gradient-bg p-1">
                    <div className="w-full h-full rounded-[22px] bg-slate-950 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent" />
                      <img 
                        src="/input_file_3.png" 
                        alt="EVA Logo" 
                        className="w-48 md:w-80 h-24 md:h-40 object-contain relative z-10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 md:top-10 right-6 md:right-10 w-12 md:w-20 h-12 md:h-20 glass rounded-2xl flex items-center justify-center animate-bounce">
                        <Sparkles className="text-blue-400 w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 w-16 md:w-24 h-16 md:h-24 glass rounded-2xl flex items-center justify-center animate-pulse">
                        <TrendingUp className="text-blue-400 w-6 h-6 md:w-8 md:h-8" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2 text-center md:text-left">
                  <h3 className="text-2xl md:text-4xl font-display font-bold mb-4 md:mb-6 leading-tight">Uma solução completa para <span className="gradient-text">líderes e visionários</span></h3>
                  <p className="text-slate-400 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
                    A EVA foi projetada especificamente para atender às demandas de CEOs, Empresários, Gestores e Estudantes de alta performance. Ela orquestra cada detalhe da sua operação ou rotina de estudos com precisão cirúrgica.
                  </p>
                  <div className="space-y-3 md:space-y-4 text-left">
                    {[
                      { text: 'Inteligência Contextual Adaptativa', desc: 'Ela aprende como sua empresa funciona.' },
                      { text: 'Automação de Processos de Ponta a Ponta', desc: 'Elimine o erro humano definitivamente.' },
                      { text: 'Visão Estratégica 360º em Tempo Real', desc: 'Nunca mais tome decisões baseadas em suposições.' }
                    ].map((item) => (
                      <div key={item.text} className="flex flex-col gap-0.5 md:gap-1">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-purple-500" />
                          <span className="text-sm md:text-base font-bold text-white">{item.text}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-slate-500 ml-3.5 md:ml-5">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {features.map((feature) => (
                  <div key={feature.title} className="glass p-8 rounded-3xl hover:bg-white/10 transition-colors group">
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${feature.color}`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold mb-2 text-white">{feature.title}</h4>
                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'benefits' && (
              <motion.div
                key="benefits"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-12"
              >
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex flex-col items-center text-center">
                    <div className={`w-20 h-20 rounded-3xl ${benefit.color} flex items-center justify-center mb-8 shadow-2xl shadow-current/20`}>
                      <benefit.icon className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold mb-4 text-white">{benefit.title}</h4>
                    <p className="text-slate-400 leading-relaxed">{benefit.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'target' && (
              <motion.div
                key="target"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {[
                  {
                    icon: Briefcase,
                    title: "CEOs e Empresários",
                    desc: "Automatize a gestão estratégica e tenha visão clara do crescimento do seu negócio sem se perder no operacional."
                  },
                  {
                    icon: BarChart2,
                    title: "Gestores e Gerentes",
                    desc: "Otimize a performance da sua equipe, delegue com precisão e acompanhe metas em tempo real com facilidade."
                  },
                  {
                    icon: GraduationCap,
                    title: "Estudantes",
                    desc: "Organize seus estudos, projetos e carreira com uma inteligência que ajuda você a priorizar o que realmente importa."
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-8 rounded-[2rem] bg-slate-950 border border-white/5 hover:border-purple-500/30 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-purple-600/10 flex items-center justify-center mb-6 group-hover:bg-purple-600/20 transition-colors">
                      <item.icon className="w-7 h-7 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
