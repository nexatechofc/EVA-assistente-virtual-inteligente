import React, { useState } from 'react';
import { Clock, Bell, Plus, MapPin, Star, User, FileText, Edit3, Calendar, Trash2, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarEvent, Employee } from '../types';

interface CalendarAgendaProps {
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  employees: Employee[];
}

export default function CalendarAgenda({ events, setEvents, employees }: CalendarAgendaProps) {
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [showEmployeeSearch, setShowEmployeeSearch] = useState(false);
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    priority: 'media' as const,
    assignee: '',
    description: '',
    location: ''
  });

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
    if (isAdding || editingEvent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isAdding, editingEvent]);

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.date) return;
    
    const newEvent: CalendarEvent = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData
    };
    
    setEvents([newEvent, ...events]);
    setIsAdding(false);
    setFormData({
      title: '',
      date: '',
      time: '',
      priority: 'media',
      assignee: '',
      description: '',
      location: ''
    });
  };

  const handleEditEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? editingEvent : ev));
    setEditingEvent(null);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Agenda da Equipe</h2>
          <p className="text-slate-400 text-sm">Organize reuniões e prazos importantes.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="gradient-bg text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Novo Agendamento
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <AnimatePresence>
        {editingEvent && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-2xl overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-xl font-bold text-white mb-6">
                {isReadOnly ? 'Detalhes do Compromisso' : 'Editar Compromisso'}
              </h3>
              <form onSubmit={handleEditEvent} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Título</label>
                    <input 
                      type="text" 
                      value={editingEvent.title}
                      onChange={e => !isReadOnly && setEditingEvent({...editingEvent, title: e.target.value})}
                      readOnly={isReadOnly}
                      className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 ${isReadOnly ? 'cursor-default opacity-70' : ''}`}
                    />
                  </div>
                  <div className="space-y-2 relative">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Responsável</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={editingEvent.assignee}
                        onChange={e => {
                          if (isReadOnly) return;
                          setEditingEvent({...editingEvent, assignee: e.target.value});
                          setEmployeeSearchTerm(e.target.value);
                          setShowEmployeeSearch(true);
                        }}
                        onFocus={() => !isReadOnly && setShowEmployeeSearch(true)}
                        readOnly={isReadOnly}
                        className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-purple-500 ${isReadOnly ? 'cursor-default opacity-70' : ''}`}
                      />
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    </div>
                    <AnimatePresence>
                      {showEmployeeSearch && !isReadOnly && (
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
                                  setEditingEvent({...editingEvent, assignee: emp.name});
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
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Data</label>
                    <input 
                      type="date" 
                      value={editingEvent.date}
                      onChange={e => !isReadOnly && setEditingEvent({...editingEvent, date: e.target.value})}
                      readOnly={isReadOnly}
                      className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 ${isReadOnly ? 'cursor-default opacity-70' : ''}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Hora</label>
                    <input 
                      type="time" 
                      value={editingEvent.time}
                      onChange={e => !isReadOnly && setEditingEvent({...editingEvent, time: e.target.value})}
                      readOnly={isReadOnly}
                      className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 ${isReadOnly ? 'cursor-default opacity-70' : ''}`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Prioridade</label>
                  <div className="flex gap-4">
                    {(['baixa', 'media', 'alta'] as const).map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => !isReadOnly && setEditingEvent({...editingEvent, priority: p})}
                        disabled={isReadOnly}
                        className={`flex-1 py-3 rounded-xl border font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                          editingEvent.priority === p 
                            ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/20' 
                            : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                        } ${isReadOnly && editingEvent.priority !== p ? 'opacity-50' : ''} ${isReadOnly ? 'cursor-default' : ''}`}
                      >
                        <Star className={`w-4 h-4 ${editingEvent.priority === p ? 'fill-white' : ''}`} />
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Descrição</label>
                  <textarea 
                    value={editingEvent.description}
                    onChange={e => !isReadOnly && setEditingEvent({...editingEvent, description: e.target.value})}
                    readOnly={isReadOnly}
                    rows={3}
                    className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 resize-none ${isReadOnly ? 'cursor-default opacity-70' : ''}`}
                  />
                </div>

                <div className="flex gap-4 mt-8">
                  {!isReadOnly && <button type="submit" className="flex-1 gradient-bg text-white py-3 rounded-xl font-bold">Salvar Alterações</button>}
                  <button type="button" onClick={() => setEditingEvent(null)} className={`px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10 ${isReadOnly ? 'flex-1' : ''}`}>
                    {isReadOnly ? 'Fechar' : 'Cancelar'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border border-white/10 w-full max-w-2xl overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <Plus className="w-6 h-6 text-purple-500" />
                Novo Agendamento
              </h3>

              <form onSubmit={handleAddEvent} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Sobre o que é?</label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="text" 
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                        placeholder="Título do compromisso"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 relative">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Quem precisa fazer?</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="text" 
                        value={formData.assignee}
                        onChange={e => {
                          setFormData({...formData, assignee: e.target.value});
                          setEmployeeSearchTerm(e.target.value);
                          setShowEmployeeSearch(true);
                        }}
                        onFocus={() => setShowEmployeeSearch(true)}
                        placeholder="Nome do responsável"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-10 text-white focus:outline-none focus:border-purple-500 transition-colors"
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
                                  setFormData({...formData, assignee: emp.name});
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
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Data</label>
                    <input 
                      type="date" 
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Hora</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="time" 
                        value={formData.time}
                        onChange={e => setFormData({...formData, time: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Prioridade</label>
                  <div className="flex gap-4">
                    {(['baixa', 'media', 'alta'] as const).map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFormData({...formData, priority: p})}
                        className={`flex-1 py-3 rounded-xl border font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                          formData.priority === p 
                            ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/20' 
                            : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${formData.priority === p ? 'fill-white' : ''}`} />
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Descrição / Detalhes</label>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Descreva o que precisa ser feito..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>

                <div className="flex justify-end gap-4">
                  <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-3 bg-white/5 text-slate-400 rounded-xl font-bold border border-white/10">Cancelar</button>
                  <button type="submit" className="px-8 py-3 gradient-bg text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-sm">
                    <Plus className="w-4 h-4" />
                    Agendar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Agenda List */}
      <div className="xl:col-span-2 space-y-6">
        <div className="glass rounded-3xl p-8 border border-white/10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-6 h-6 text-purple-500" />
              Compromissos Agendados
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Calendar className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500">Nenhum compromisso agendado.</p>
              </div>
            ) : (
              events.map(event => (
                <div key={event.id} className="glass p-4 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all group flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
                      event.priority === 'alta' ? 'bg-rose-500/20 text-rose-400' :
                      event.priority === 'media' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                      event.priority === 'alta' ? 'bg-rose-500/20 text-rose-400' :
                      event.priority === 'media' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {event.priority}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 mb-3">
                    <h4 className="font-bold text-white text-sm truncate group-hover:text-purple-400 transition-colors">{event.title}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{event.description}</p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/5">
                    <div className="flex flex-wrap items-center gap-2 text-[9px] font-medium text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />
                        {new Date(event.date).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {event.time}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1 text-[9px] text-slate-500">
                        <User className="w-2.5 h-2.5" />
                        {event.assignee}
                      </div>
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => {
                            setIsReadOnly(true);
                            setEditingEvent(event);
                          }}
                          className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all"
                          title="Ver detalhes"
                        >
                          <Search className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => {
                            setIsReadOnly(false);
                            setEditingEvent(event);
                          }}
                          className="p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-all"
                          title="Editar"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteEvent(event.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right: Upcoming Events */}
      <div className="space-y-6">
        <div className="glass rounded-3xl p-6 border border-white/10 h-full">
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-purple-500" />
            <h3 className="font-bold text-white">Agenda Próxima</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {events.map(event => (
              <div key={event.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/20 transition-all group flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    event.priority === 'alta' ? 'bg-rose-500/20 text-rose-400' :
                    event.priority === 'media' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {event.priority}
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="flex items-center gap-1 text-slate-500 text-[10px]">
                      <Clock className="w-2.5 h-2.5" />
                      {event.time}
                    </div>
                    <button 
                      onClick={() => {
                        setIsReadOnly(true);
                        setEditingEvent(event);
                      }}
                      className="p-1 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-colors"
                      title="Ver detalhes"
                    >
                      <Search className="w-2.5 h-2.5" />
                    </button>
                    <button 
                      onClick={() => {
                        setIsReadOnly(false);
                        setEditingEvent(event);
                      }}
                      className="p-1 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors"
                      title="Editar"
                    >
                      <Edit3 className="w-2.5 h-2.5" />
                    </button>
                    <button 
                      onClick={() => handleDeleteEvent(event.id)}
                      className="p-1 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors"
                      title="Excluir"
                    >
                      <Plus className="w-2.5 h-2.5 rotate-45" />
                    </button>
                  </div>
                </div>
                <h4 className="font-bold text-white text-xs mb-1 group-hover:text-purple-400 transition-colors truncate">{event.title}</h4>
                <p className="text-[10px] text-slate-500 mb-3 line-clamp-2 flex-1">{event.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-[8px] font-bold text-white">
                      {event.assignee.charAt(0)}
                    </div>
                    <span className="text-[10px] text-slate-400 truncate">{event.assignee}</span>
                  </div>
                  <span className="text-[8px] font-bold text-slate-600">{new Date(event.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
