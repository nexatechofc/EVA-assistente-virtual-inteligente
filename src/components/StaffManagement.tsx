import React, { useState } from 'react';
import { User, CheckCircle2, Circle, Plus, Search, Filter, Edit3, MoreVertical, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Employee } from '../types';

interface StaffManagementProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

export default function StaffManagement({ employees, setEmployees }: StaffManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: '', role: '' });

  React.useEffect(() => {
    if (isAdding || editingEmployee) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isAdding, editingEmployee]);

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.role) return;

    const employee: Employee = {
      id: Math.random().toString(36).substr(2, 9),
      name: newEmployee.name,
      role: newEmployee.role,
      avatar: `https://i.pravatar.cc/150?u=${newEmployee.name}`,
      tasks: []
    };
    setEmployees([employee, ...employees]);
    setIsAdding(false);
    setNewEmployee({ name: '', role: '' });
  };

  const handleEditEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmployee) return;
    setEmployees(prev => prev.map(emp => emp.id === editingEmployee.id ? editingEmployee : emp));
    setEditingEmployee(null);
  };

  const toggleTask = (employeeId: string, taskId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === employeeId) {
        return {
          ...emp,
          tasks: emp.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
        };
      }
      return emp;
    }));
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Equipe</h2>
          <p className="text-slate-400 text-sm">Visualize quem é a pessoa e quais tarefas ela tem para fazer.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="gradient-bg text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Novo Funcionário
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
              <h3 className="text-xl font-bold text-white mb-6">Novo Funcionário</h3>
              <form onSubmit={handleAddEmployee} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    value={newEmployee.name}
                    onChange={e => setNewEmployee({...newEmployee, name: e.target.value})}
                    placeholder="Ex: João Silva"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Cargo</label>
                  <input 
                    type="text" 
                    value={newEmployee.role}
                    onChange={e => setNewEmployee({...newEmployee, role: e.target.value})}
                    placeholder="Ex: Designer UI"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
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

      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por nome ou cargo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>

      <AnimatePresence>
        {editingEmployee && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-6">Editar Funcionário</h3>
              <form onSubmit={handleEditEmployee} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nome</label>
                  <input 
                    type="text" 
                    value={editingEmployee.name}
                    onChange={e => setEditingEmployee({...editingEmployee, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Cargo</label>
                  <input 
                    type="text" 
                    value={editingEmployee.role}
                    onChange={e => setEditingEmployee({...editingEmployee, role: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar</button>
                  <button type="button" onClick={() => setEditingEmployee(null)} className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredEmployees.map(employee => (
          <div key={employee.id} className="glass rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/10 hover:border-purple-500/30 transition-all group">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 md:gap-4 mb-4 md:mb-6">
              <img 
                src={employee.avatar} 
                alt={employee.name} 
                className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl object-cover border-2 border-purple-500/20"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-white text-sm md:text-lg truncate">{employee.name}</h4>
                <p className="text-purple-400 text-[10px] md:text-sm font-medium truncate">{employee.role}</p>
              </div>
              <button 
                onClick={() => setEditingEmployee(employee)}
                className="text-slate-500 hover:text-white p-1.5 hover:bg-white/5 rounded-lg transition-all"
              >
                <Edit3 className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            <div className="space-y-2 md:space-y-3">
              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div className="space-y-1">
                  <p className="text-[8px] md:text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Feitos</p>
                  <div className="text-lg md:text-2xl font-bold text-white">
                    {employee.tasks.filter(t => t.completed).length}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[8px] md:text-[10px] font-bold text-rose-500 uppercase tracking-widest">Pendentes</p>
                  <div className="text-lg md:text-2xl font-bold text-white">
                    {employee.tasks.filter(t => !t.completed).length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
