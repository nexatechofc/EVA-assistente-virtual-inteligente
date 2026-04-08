import React, { useState } from 'react';
import { Target, TrendingUp, CheckCircle2, Plus, Trash2, Edit3, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { Goal } from '../types';

interface GoalsManagementProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
}

export default function GoalsManagement({ goals, setGoals }: GoalsManagementProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [newGoal, setNewGoal] = useState({ title: '', target: '', current: '', deadline: '', priority: 'media' as const });

  React.useEffect(() => {
    if (editingGoal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [editingGoal]);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.title) return;
    const goal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      ...newGoal,
      progress: (parseFloat(newGoal.current) / parseFloat(newGoal.target)) * 100 || 0
    };
    setGoals([...goals, goal]);
    setIsAdding(false);
    setNewGoal({ title: '', target: '', current: '', deadline: '', priority: 'media' });
  };

  const handleEditGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGoal) return;
    const progress = (parseFloat(editingGoal.current) / parseFloat(editingGoal.target)) * 100 || 0;
    setGoals(prev => prev.map(g => g.id === editingGoal.id ? { ...editingGoal, progress } : g));
    setEditingGoal(null);
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Metas da Empresa</h2>
          <p className="text-slate-400 text-sm">Acompanhe o progresso dos seus objetivos principais.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="gradient-bg text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity w-full sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Nova Meta
        </button>
      </div>

      <AnimatePresence>
        {editingGoal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-6">Editar Meta</h3>
              <form onSubmit={handleEditGoal} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título</label>
                  <input 
                    type="text" 
                    value={editingGoal.title}
                    onChange={e => setEditingGoal({...editingGoal, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Alvo</label>
                    <input 
                      type="text" 
                      value={editingGoal.target}
                      onChange={e => setEditingGoal({...editingGoal, target: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Atual</label>
                    <input 
                      type="text" 
                      value={editingGoal.current}
                      onChange={e => setEditingGoal({...editingGoal, current: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar</button>
                  <button type="button" onClick={() => setEditingGoal(null)} className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass p-8 rounded-3xl border border-white/10"
          >
            <form onSubmit={handleAddGoal} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título da Meta</label>
                <input 
                  type="text" 
                  value={newGoal.title}
                  onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="Ex: Aumentar faturamento"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Prazo Final</label>
                <input 
                  type="date" 
                  value={newGoal.deadline}
                  onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Valor Alvo (Número ou %)</label>
                <input 
                  type="text" 
                  value={newGoal.target}
                  onChange={e => setNewGoal({...newGoal, target: e.target.value})}
                  placeholder="Ex: 100000"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Valor Atual</label>
                <input 
                  type="text" 
                  value={newGoal.current}
                  onChange={e => setNewGoal({...newGoal, current: e.target.value})}
                  placeholder="Ex: 50000"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div className="md:col-span-2 flex gap-4">
                <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar Meta</button>
                <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => (
          <div key={goal.id} className="glass p-6 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group relative flex flex-col">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center text-purple-400 shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-white text-sm md:text-base truncate">{goal.title}</h4>
                  <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest truncate">Prazo: {new Date(goal.deadline).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setEditingGoal(goal)}
                  className="p-2 text-slate-600 hover:text-purple-400 transition-colors bg-white/5 rounded-lg"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => removeGoal(goal.id)}
                  className="p-2 text-slate-600 hover:text-rose-500 transition-colors bg-white/5 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 mt-auto pt-6 border-t border-white/5">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <TrendingUp className="w-3 h-3 text-purple-400" />
                  <span>Progresso</span>
                </div>
                <span className="text-white font-bold bg-purple-600/20 px-2 py-0.5 rounded-full border border-purple-500/20">{goal.progress.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  className="h-full gradient-bg rounded-full shadow-[0_0_10px_rgba(147,51,234,0.3)]"
                />
              </div>
              <div className="flex justify-between items-end bg-white/5 p-4 rounded-2xl border border-white/5">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold">Atual / Alvo</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-white">{goal.current}</span>
                    <span className="text-slate-500 text-xs">/</span>
                    <span className="text-sm font-bold text-purple-400">{goal.target}</span>
                  </div>
                </div>
                <div className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg ${
                  goal.priority === 'alta' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/20' : 'bg-blue-500/20 text-blue-400 border border-blue-500/20'
                }`}>
                  {goal.priority}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
