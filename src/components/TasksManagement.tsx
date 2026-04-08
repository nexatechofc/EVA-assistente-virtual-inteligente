import React, { useState } from 'react';
import { Plus, Search, Filter, Trash2, CheckCircle2, Circle, MoreVertical, GripVertical, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task, Employee } from '../types';

interface TasksManagementProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (taskData: Omit<Task, 'id' | 'completed'>) => void;
  onRemoveTask: (taskId: string) => void;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

export default function TasksManagement({ 
  tasks, 
  onToggleTask, 
  onAddTask, 
  onRemoveTask, 
  setTasks, 
  employees, 
  setEmployees 
}: TasksManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showEmployeeSearch, setShowEmployeeSearch] = useState(false);
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '', assignee: '', priority: 'media' as const });

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.relative')) {
        setShowEmployeeSearch(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  React.useEffect(() => {
    if (isAdding || editingTask) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isAdding, editingTask]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.assignee) return;

    onAddTask({
      title: newTask.title,
      description: newTask.description,
      assignee: newTask.assignee,
      priority: newTask.priority,
    });

    setIsAdding(false);
    setNewTask({ title: '', description: '', assignee: '', priority: 'media' });
  };

  const handleEditTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    
    const oldTask = tasks.find(t => t.id === editingTask.id);
    setTasks(prev => prev.map(t => t.id === editingTask.id ? editingTask : t));

    // Update employee tasks if assignee or status changed
    setEmployees(prev => prev.map(emp => {
      // Remove from old assignee if changed
      if (oldTask && oldTask.assignee !== editingTask.assignee && emp.name === oldTask.assignee) {
        return {
          ...emp,
          tasks: emp.tasks.filter(t => t.id !== editingTask.id)
        };
      }
      // Add to new assignee if changed
      if (oldTask && oldTask.assignee !== editingTask.assignee && emp.name === editingTask.assignee) {
        return {
          ...emp,
          tasks: [...emp.tasks, { id: editingTask.id, title: editingTask.title, completed: editingTask.completed }]
        };
      }
      // Update in current assignee if status or title changed
      if (emp.name === editingTask.assignee) {
        return {
          ...emp,
          tasks: emp.tasks.map(t => t.id === editingTask.id ? { ...t, title: editingTask.title, completed: editingTask.completed } : t)
        };
      }
      return emp;
    }));

    setEditingTask(null);
  };

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.assignee.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Gerenciamento de Tarefas</h2>
          <p className="text-slate-400 text-sm">Adicione, remova e organize as atividades da sua equipe.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="gradient-bg text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Nova Tarefa
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-6">Nova Tarefa</h3>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título da Tarefa</label>
                  <input 
                    type="text" 
                    value={newTask.title}
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    placeholder="Ex: Finalizar relatório"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2 relative">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Responsável</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={newTask.assignee}
                      onChange={e => {
                        setNewTask({...newTask, assignee: e.target.value});
                        setEmployeeSearchTerm(e.target.value);
                        setShowEmployeeSearch(true);
                      }}
                      onFocus={() => setShowEmployeeSearch(true)}
                      placeholder="Ex: Ana Silva"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-purple-500"
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                  <AnimatePresence>
                    {showEmployeeSearch && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-[210] left-0 right-0 mt-1 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-40 overflow-y-auto"
                      >
                        {employees
                          .filter(emp => emp.name.toLowerCase().includes(employeeSearchTerm.toLowerCase()))
                          .map(emp => (
                            <button
                              key={emp.id}
                              type="button"
                              onClick={() => {
                                setNewTask({...newTask, assignee: emp.name});
                                setShowEmployeeSearch(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-white/10 transition-colors flex items-center gap-2"
                            >
                              <div className="w-6 h-6 rounded-full bg-purple-600/20 flex items-center justify-center text-[10px] font-bold text-purple-400">
                                {emp.name.charAt(0)}
                              </div>
                              {emp.name}
                            </button>
                          ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Detalhes (O que fazer?)</label>
                  <textarea 
                    value={newTask.description}
                    onChange={e => setNewTask({...newTask, description: e.target.value})}
                    placeholder="Descreva os detalhes da tarefa..."
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Prioridade</label>
                  <select 
                    value={newTask.priority}
                    onChange={e => setNewTask({...newTask, priority: e.target.value as any})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Adicionar</button>
                  <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por tarefa ou responsável..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>

      <AnimatePresence>
        {editingTask && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-6">Editar Tarefa</h3>
              <form onSubmit={handleEditTask} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título</label>
                  <input 
                    type="text" 
                    value={editingTask.title}
                    onChange={e => setEditingTask({...editingTask, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2 relative">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Responsável</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={editingTask.assignee}
                      onChange={e => {
                        setEditingTask({...editingTask, assignee: e.target.value});
                        setEmployeeSearchTerm(e.target.value);
                        setShowEmployeeSearch(true);
                      }}
                      onFocus={() => setShowEmployeeSearch(true)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-purple-500"
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                  <AnimatePresence>
                    {showEmployeeSearch && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-[210] left-0 right-0 mt-1 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-40 overflow-y-auto"
                      >
                        {employees
                          .filter(emp => emp.name.toLowerCase().includes(employeeSearchTerm.toLowerCase()))
                          .map(emp => (
                            <button
                              key={emp.id}
                              type="button"
                              onClick={() => {
                                setEditingTask({...editingTask, assignee: emp.name});
                                setShowEmployeeSearch(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-white/10 transition-colors flex items-center gap-2"
                            >
                              <div className="w-6 h-6 rounded-full bg-purple-600/20 flex items-center justify-center text-[10px] font-bold text-purple-400">
                                {emp.name.charAt(0)}
                              </div>
                              {emp.name}
                            </button>
                          ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Detalhes</label>
                  <textarea 
                    value={editingTask.description}
                    onChange={e => setEditingTask({...editingTask, description: e.target.value})}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Prioridade</label>
                  <select 
                    value={editingTask.priority}
                    onChange={e => setEditingTask({...editingTask, priority: e.target.value as any})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar</button>
                  <button type="button" onClick={() => setEditingTask(null)} className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map(task => (
          <motion.div 
            key={task.id} 
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-5 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group relative"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onToggleTask(task.id)}
                  className="shrink-0"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-600 hover:text-slate-400" />
                  )}
                </button>
                <div className="flex flex-col">
                  <span className={`text-sm font-bold leading-tight ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {task.title}
                  </span>
                  <span className="text-[10px] text-purple-400 font-medium mt-1">{task.assignee}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setEditingTask(task)}
                  className="p-1.5 text-slate-500 hover:text-purple-400 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onRemoveTask(task.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {task.description && (
              <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">
                {task.description}
              </p>
            )}

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                task.priority === 'alta' ? 'bg-rose-500/20 text-rose-400' :
                task.priority === 'media' ? 'bg-amber-500/20 text-amber-400' :
                'bg-blue-500/20 text-blue-400'
              }`}>
                {task.priority}
              </span>
              <GripVertical className="w-4 h-4 text-slate-700" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
