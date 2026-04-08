import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X,
  CheckSquare,
  User,
  Target,
  ClipboardList,
  Sparkles,
  ArrowRight,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AIChat from './AIChat';
import StaffManagement from './StaffManagement';
import CalendarAgenda from './CalendarAgenda';
import TasksManagement from './TasksManagement';
import GoalsManagement from './GoalsManagement';
import PlanningManagement from './PlanningManagement';
import AccountSettings from './AccountSettings';
import { Employee, Task, CalendarEvent, Goal, UserAccount } from '../types';

const initialEmployees: Employee[] = [
  {
    id: '1',
    name: 'Ana Silva',
    role: 'Designer UI/UX',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    tasks: [
      { id: 't1', title: 'Finalizar protótipo da EVA', completed: true },
      { id: 't2', title: 'Revisar guia de estilos', completed: false },
    ]
  },
  {
    id: '2',
    name: 'Carlos Santos',
    role: 'Desenvolvedor Fullstack',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
    tasks: [
      { id: 't3', title: 'Integrar API do Gemini', completed: true },
      { id: 't4', title: 'Otimizar banco de dados', completed: false },
      { id: 't5', title: 'Corrigir bugs no login', completed: true },
    ]
  },
  {
    id: '3',
    name: 'Mariana Costa',
    role: 'Gerente de Projetos',
    avatar: 'https://i.pravatar.cc/150?u=mariana',
    tasks: [
      { id: 't6', title: 'Reunião com stakeholders', completed: false },
      { id: 't7', title: 'Planejamento do Q2', completed: false },
    ]
  }
];

const initialTasks: Task[] = [
  { id: '1', title: 'Finalizar protótipo da EVA', description: 'Criar as telas principais no Figma', completed: true, priority: 'alta', assignee: 'Ana Silva' },
  { id: '2', title: 'Revisar guia de estilos', description: 'Garantir que as cores e fontes estão consistentes', completed: false, priority: 'media', assignee: 'Ana Silva' },
  { id: '3', title: 'Integrar API do Gemini', description: 'Configurar o SDK e criar os endpoints', completed: true, priority: 'alta', assignee: 'Carlos Santos' },
  { id: '4', title: 'Otimizar banco de dados', description: 'Adicionar índices e revisar queries lentas', completed: false, priority: 'baixa', assignee: 'Carlos Santos' },
  { id: '5', title: 'Reunião com stakeholders', description: 'Apresentar o progresso do sprint', completed: false, priority: 'alta', assignee: 'Mariana Costa' },
];

const initialEvents: CalendarEvent[] = [
  { 
    id: '1', 
    title: 'Reunião de Equipe', 
    time: '09:00', 
    date: '2026-03-23', 
    priority: 'alta', 
    assignee: 'Ana Silva',
    description: 'Discussão sobre o roadmap do Q2',
    location: 'Sala Zoom' 
  },
  { 
    id: '2', 
    title: 'Entrega do Projeto EVA', 
    time: '18:00', 
    date: '2026-03-23', 
    priority: 'alta',
    assignee: 'Carlos Santos',
    description: 'Finalização e deploy da versão beta'
  },
];

const initialGoals: Goal[] = [
  { id: '1', title: 'Aumentar Vendas', target: 'R$ 100.000', current: 'R$ 65.000', progress: 65, deadline: '2026-06-30', priority: 'alta' },
  { id: '2', title: 'Novos Clientes', target: '50', current: '22', progress: 44, deadline: '2026-04-15', priority: 'media' },
  { id: '3', title: 'Satisfação do Cliente', target: '95%', current: '88%', progress: 88, deadline: '2026-12-31', priority: 'alta' },
];

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'staff' | 'tasks' | 'calendar' | 'overview' | 'goals' | 'planning' | 'account'>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountInfo, setShowAccountInfo] = useState(false);
  
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [userAccount, setUserAccount] = useState<UserAccount>({
    name: 'Administrador Master',
    email: 'nexatechofc@gmail.com',
    company: 'NexaTech Solutions',
    manager: 'Diretoria Executiva'
  });

  const handleToggleTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newCompleted = !task.completed;
    
    // Update tasks state
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: newCompleted } : t));

    // Update employees state
    setEmployees(prev => prev.map(emp => {
      if (emp.name === task.assignee) {
        return {
          ...emp,
          tasks: emp.tasks.map(t => t.id === taskId ? { ...t, completed: newCompleted } : t)
        };
      }
      return emp;
    }));
  };

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'completed'>) => {
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      ...newTaskData,
      completed: false
    };
    
    setTasks(prev => [task, ...prev]);

    setEmployees(prev => prev.map(emp => {
      if (emp.name === task.assignee) {
        return {
          ...emp,
          tasks: [...emp.tasks, { id: task.id, title: task.title, completed: false }]
        };
      }
      return emp;
    }));
  };

  const handleRemoveTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    setTasks(prev => prev.filter(t => t.id !== taskId));

    setEmployees(prev => prev.map(emp => {
      if (emp.name === task.assignee) {
        return {
          ...emp,
          tasks: emp.tasks.filter(t => t.id !== taskId)
        };
      }
      return emp;
    }));
  };

  const handleCreateEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      id: Math.random().toString(36).substr(2, 9),
      ...eventData
    };
    setEvents(prev => [newEvent, ...prev]);
  };
  
  useEffect(() => {
    setShowNotifications(false);
    setShowAccountInfo(false);
  }, [activeTab]);

  const menuItems = [
    { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'chat', label: 'Chat com EVA', icon: MessageSquare },
    { id: 'staff', label: 'Equipe', icon: Users },
    { id: 'tasks', label: 'Tarefas', icon: CheckSquare },
    { id: 'calendar', label: 'Agenda', icon: Calendar },
    { id: 'goals', label: 'Metas', icon: Target },
    { id: 'planning', label: 'Planejamento', icon: ClipboardList },
  ];

  const getNotifications = () => {
    switch (activeTab) {
      case 'staff': return [
        { id: 1, text: 'Carlos Santos completou uma tarefa', time: '15 min atrás' },
        { id: 2, text: 'Novo funcionário adicionado: Roberto Lima', time: '2 horas atrás' },
      ];
      case 'tasks': return [
        { id: 1, text: 'Prazo da tarefa "API Gemini" expira amanhã', time: '1 hora atrás' },
        { id: 2, text: 'Mariana Costa alterou prioridade de tarefa', time: '3 horas atrás' },
      ];
      case 'calendar': return [
        { id: 1, text: 'Reunião de equipe em 30 minutos', time: '30 min atrás' },
        { id: 2, text: 'Evento "Lançamento Beta" confirmado', time: '5 horas atrás' },
      ];
      case 'goals': return [
        { id: 1, text: 'Meta "Vendas" atingiu 65%', time: '10 min atrás' },
        { id: 2, text: 'Nova meta de Q3 adicionada', time: '1 dia atrás' },
      ];
      case 'planning': return [
        { id: 1, text: 'Plano "Marketing" atualizado', time: '45 min atrás' },
        { id: 2, text: 'Novo passo concluído no plano "Expansão"', time: '2 horas atrás' },
      ];
      default: return [
        { id: 1, text: 'Bem-vindo ao painel da EVA', time: 'Agora' },
        { id: 2, text: 'Confira as novas dicas de gestão', time: '5 min atrás' },
      ];
    }
  };

  const notifications = getNotifications();

  const renderContent = () => {
    switch (activeTab) {
      case 'chat': return (
        <div className="max-w-6xl mx-auto h-full">
          <AIChat 
            employees={employees} 
            tasks={tasks} 
            goals={goals}
            onAddTask={handleAddTask}
            onAddEvent={handleCreateEvent}
          />
        </div>
      );
      case 'staff': return (
        <StaffManagement 
          employees={employees} 
          setEmployees={setEmployees}
        />
      );
      case 'tasks': return (
        <TasksManagement 
          tasks={tasks} 
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onRemoveTask={handleRemoveTask}
          setTasks={setTasks}
          employees={employees}
          setEmployees={setEmployees}
        />
      );
      case 'calendar': return (
        <CalendarAgenda 
          events={events} 
          setEvents={setEvents} 
          employees={employees}
        />
      );
      case 'goals': return (
        <GoalsManagement 
          goals={goals}
          setGoals={setGoals}
        />
      );
      case 'planning': return <PlanningManagement />;
      case 'account': return (
        <AccountSettings 
          account={userAccount}
          onUpdate={setUserAccount}
        />
      );
      default: return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-6 rounded-3xl border border-white/10">
              <p className="text-slate-400 text-sm mb-1">Tarefas Pendentes</p>
              <h4 className="text-3xl font-bold text-white">{tasks.filter(t => !t.completed).length}</h4>
              <div className="mt-4 flex items-center gap-2 text-xs text-emerald-500">
                <span className="bg-emerald-500/20 px-2 py-1 rounded-md">Total: {tasks.length}</span>
              </div>
            </div>
            <div className="glass p-6 rounded-3xl border border-white/10">
              <p className="text-slate-400 text-sm mb-1">Compromissos Hoje</p>
              <h4 className="text-3xl font-bold text-white">4</h4>
              <div className="mt-4 flex items-center gap-2 text-xs text-purple-500">
                <span className="bg-purple-500/20 px-2 py-1 rounded-md">Próximo às 14:30</span>
              </div>
            </div>
            <div className="glass p-6 rounded-3xl border border-white/10">
              <p className="text-slate-400 text-sm mb-1">Funcionários Ativos</p>
              <h4 className="text-3xl font-bold text-white">{employees.length}</h4>
              <div className="mt-4 flex items-center gap-2 text-xs text-blue-500">
                <span className="bg-blue-500/20 px-2 py-1 rounded-md">Todos online</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Insights Estratégicos
              </h3>
              <div className="glass p-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-purple-600/10 to-indigo-600/10 relative overflow-hidden group">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <p className="text-slate-200 leading-relaxed text-lg font-medium italic relative z-10">
                  "Sua eficiência operacional aumentou 12% esta semana. Recomendo focar na revisão do roadmap com Mariana para manter o momentum. O alinhamento estratégico agora garantirá um Q2 excepcional."
                </p>
                <div className="mt-6 flex items-center justify-between relative z-10">
                  <button 
                    onClick={() => setActiveTab('chat')}
                    className="px-6 py-2 rounded-full bg-white/10 text-white text-sm font-bold hover:bg-white/20 transition-all flex items-center gap-2"
                  >
                    Consultar EVA
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Análise em tempo real</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Atividade Recente</h3>
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-slate-400">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-white">Carlos Santos completou uma tarefa</p>
                      <p className="text-xs text-slate-500">Há 15 minutos</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 w-72 glass border-r border-white/10 z-[100] transition-all duration-300 ease-in-out overflow-y-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 md:p-8 flex flex-col min-h-full">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-purple-600/20">
                <LayoutDashboard className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tighter">EVA</span>
            </div>
            <button 
              className="lg:hidden p-2 text-slate-400 hover:text-white"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 space-y-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-8 space-y-2">
            <button 
              onClick={() => {
                setActiveTab('account');
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'account' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="font-medium">Sobre Conta</span>
            </button>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 md:h-20 glass border-b border-white/10 px-4 md:px-8 flex items-center justify-between shrink-0 z-[60] relative">
          <div className="flex items-center gap-4 md:gap-8 flex-1">
            <div className="flex items-center gap-1">
              <button 
                className="p-1 text-slate-400 hover:text-white transition-colors"
                onClick={() => setIsSidebarOpen(true)}
              >
                <MoreVertical className="w-6 h-6" />
              </button>
              <span className="text-xl md:text-2xl font-display font-bold text-white tracking-tighter">EVA</span>
            </div>

            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Pesquisar no painel..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowAccountInfo(false);
                }}
                className={`relative p-2 transition-colors ${showNotifications ? 'text-purple-400 bg-white/5 rounded-lg' : 'text-slate-400 hover:text-white'}`}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-950" />
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-72 sm:w-80 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-4 z-[70]"
                  >
                    <h5 className="font-bold text-white mb-4 px-2">Notificações</h5>
                    <div className="space-y-2">
                      {notifications.map(n => (
                        <div key={n.id} className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                          <p className="text-sm text-slate-200">{n.text}</p>
                          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">{n.time}</p>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => alert('Funcionalidade de notificações em breve!')}
                      className="w-full mt-4 py-2 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors border-t border-white/10 pt-4"
                    >
                      Ver todas as notificações
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative flex items-center gap-3 pl-3 md:pl-6 border-l border-white/10">
              <button 
                onClick={() => {
                  setShowAccountInfo(!showAccountInfo);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-white">{userAccount.name.split(' ')[0]}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">Plano Pro</p>
                </div>
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs md:text-sm font-bold shadow-lg shadow-purple-600/20">
                  {userAccount.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
              </button>

              <AnimatePresence>
                {showAccountInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-4 w-64 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 z-[70]"
                  >
                    <div className="flex flex-col items-center text-center mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold mb-3">
                        {userAccount.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <h5 className="font-bold text-white">{userAccount.name}</h5>
                      <p className="text-xs text-slate-400">{userAccount.email}</p>
                    </div>
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => {
                          setActiveTab('account');
                          setShowAccountInfo(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm"
                      >
                        <User className="w-4 h-4" /> Sobre Conta
                      </button>
                      <div className="h-px bg-white/10 my-2" />
                      <button 
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all text-sm"
                      >
                        <LogOut className="w-4 h-4" /> Sair da conta
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
