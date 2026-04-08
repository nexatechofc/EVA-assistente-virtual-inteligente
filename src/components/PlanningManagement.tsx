import React, { useState } from 'react';
import { ClipboardList, Plus, Trash2, CheckCircle2, Circle, ChevronRight, ChevronLeft, Save, Sparkles, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Step {
  id: string;
  title: string;
  completed: boolean;
}

interface Plan {
  id: string;
  title: string;
  description: string;
  steps: Step[];
  progress: number;
  category: string;
}

const initialPlans: Plan[] = [
  { 
    id: '1', 
    title: 'Lançamento de Produto', 
    description: 'Plano para o lançamento da nova linha de cosméticos.',
    category: 'Marketing',
    steps: [
      { id: 's1', title: 'Pesquisa de mercado', completed: true },
      { id: 's2', title: 'Definição de preço', completed: true },
      { id: 's3', title: 'Campanha em redes sociais', completed: false },
      { id: 's4', title: 'Evento de lançamento', completed: false },
    ],
    progress: 50
  },
];

export default function PlanningManagement() {
  const [plans, setPlans] = useState<Plan[]>(initialPlans);
  const [isAdding, setIsAdding] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [newPlan, setNewPlan] = useState({ title: '', description: '', category: '', steps: [] as Step[] });
  const [tempStep, setTempStep] = useState('');

  const handleAddPlan = () => {
    const plan: Plan = {
      id: Math.random().toString(36).substr(2, 9),
      ...newPlan,
      progress: 0
    };
    setPlans([...plans, plan]);
    setIsAdding(false);
    setNewPlan({ title: '', description: '', category: '', steps: [] });
    setCurrentStep(1);
  };

  const handleEditPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;
    setPlans(prev => prev.map(p => p.id === editingPlan.id ? editingPlan : p));
    setEditingPlan(null);
  };

  const addStepToNewPlan = () => {
    if (!tempStep.trim()) return;
    setNewPlan({
      ...newPlan,
      steps: [...newPlan.steps, { id: Math.random().toString(36).substr(2, 9), title: tempStep, completed: false }]
    });
    setTempStep('');
  };

  const toggleStep = (planId: string, stepId: string) => {
    setPlans(prev => prev.map(plan => {
      if (plan.id === planId) {
        const newSteps = plan.steps.map(s => s.id === stepId ? { ...s, completed: !s.completed } : s);
        const progress = (newSteps.filter(s => s.completed).length / newSteps.length) * 100;
        return { ...plan, steps: newSteps, progress };
      }
      return plan;
    }));
  };

  const removePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Planejamento Estratégico</h2>
          <p className="text-slate-400 text-sm">Crie planos passo a passo para seus projetos.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="gradient-bg text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Novo Plano
        </button>
      </div>

      <AnimatePresence>
        {editingPlan && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-6">Editar Plano</h3>
              <form onSubmit={handleEditPlan} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título</label>
                  <input 
                    type="text" 
                    value={editingPlan.title}
                    onChange={e => setEditingPlan({...editingPlan, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Descrição</label>
                  <textarea 
                    value={editingPlan.description}
                    onChange={e => setEditingPlan({...editingPlan, description: e.target.value})}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar</button>
                  <button type="button" onClick={() => setEditingPlan(null)} className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
              <motion.div 
                animate={{ width: `${(currentStep / 3) * 100}%` }}
                className="h-full gradient-bg"
              />
            </div>

            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                Passo {currentStep} de 3
              </h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-500 hover:text-white">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            {currentStep === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título do Plano</label>
                  <input 
                    type="text" 
                    value={newPlan.title}
                    onChange={e => setNewPlan({...newPlan, title: e.target.value})}
                    placeholder="Ex: Expansão Regional"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Categoria</label>
                  <input 
                    type="text" 
                    value={newPlan.category}
                    onChange={e => setNewPlan({...newPlan, category: e.target.value})}
                    placeholder="Ex: Marketing, Vendas, Operações"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Descrição do Plano</label>
                  <textarea 
                    value={newPlan.description}
                    onChange={e => setNewPlan({...newPlan, description: e.target.value})}
                    placeholder="Descreva o objetivo deste planejamento..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Adicionar Passos</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={tempStep}
                      onChange={e => setTempStep(e.target.value)}
                      placeholder="Ex: Contratar equipe local"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <button 
                      type="button"
                      onClick={addStepToNewPlan}
                      className="p-3 bg-purple-600 rounded-xl text-white hover:bg-purple-500 transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-hide">
                  {newPlan.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="w-6 h-6 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 text-xs font-bold">
                        {idx + 1}
                      </div>
                      <span className="text-sm text-slate-200">{step.title}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="mt-8 flex justify-between">
              <button 
                disabled={currentStep === 1}
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10 disabled:opacity-30 flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" /> Anterior
              </button>
              {currentStep < 3 ? (
                <button 
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="px-6 py-3 gradient-bg text-white rounded-xl font-bold flex items-center gap-2"
                >
                  Próximo <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button 
                  onClick={handleAddPlan}
                  className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-500 transition-colors"
                >
                  <Save className="w-5 h-5" /> Finalizar Plano
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {plans.map(plan => (
          <div key={plan.id} className="glass p-4 rounded-2xl md:rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 min-w-0">
                <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-purple-600/20 text-purple-400 mb-1 inline-block">
                  {plan.category}
                </span>
                <h4 className="text-sm md:text-lg font-bold text-white truncate">{plan.title}</h4>
                <p className="text-[10px] md:text-sm text-slate-500 mt-1 line-clamp-1">{plan.description}</p>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setEditingPlan(plan)}
                  className="p-1 text-slate-600 hover:text-purple-400 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
                <button 
                  onClick={() => removePlan(plan.id)}
                  className="p-1 text-slate-600 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 mt-auto pt-4 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">
                  <span>Progresso</span>
                  <span>{plan.progress.toFixed(0)}%</span>
                </div>
                <div className="h-1.5 md:h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${plan.progress}%` }}
                    className="h-full gradient-bg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Passos</p>
                <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto scrollbar-hide pr-1">
                  {plan.steps.map(step => (
                    <div 
                      key={step.id} 
                      onClick={() => toggleStep(plan.id, step.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        step.completed ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-white/5 border-white/5 text-slate-400'
                      }`}
                    >
                      {step.completed ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                      <span className="text-[9px] md:text-[11px] font-medium">{step.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
