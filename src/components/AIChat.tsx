import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { Employee, Task, CalendarEvent, Goal } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'ai';
  content: string;
}

interface AIChatProps {
  employees: Employee[];
  tasks: Task[];
  goals: Goal[];
  onAddTask: (taskData: Omit<Task, 'id' | 'completed'>) => void;
  onAddEvent: (eventData: Omit<CalendarEvent, 'id'>) => void;
}

export default function AIChat({ employees, tasks, goals, onAddTask, onAddEvent }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Bem-vindo à central de comando EVA. Estou pronta para otimizar sua operação. Como posso auxiliar na sua estratégia hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const createTaskFunction: FunctionDeclaration = {
    name: "create_task",
    parameters: {
      type: Type.OBJECT,
      description: "Cria uma nova tarefa no sistema.",
      properties: {
        title: { type: Type.STRING, description: "Título da tarefa" },
        description: { type: Type.STRING, description: "Descrição detalhada da tarefa" },
        assignee: { type: Type.STRING, description: "Nome do funcionário responsável" },
        priority: { type: Type.STRING, enum: ["baixa", "media", "alta"], description: "Prioridade da tarefa" },
      },
      required: ["title", "assignee", "priority"],
    },
  };

  const createEventFunction: FunctionDeclaration = {
    name: "create_calendar_event",
    parameters: {
      type: Type.OBJECT,
      description: "Agenda um novo compromisso ou reunião no calendário.",
      properties: {
        title: { type: Type.STRING, description: "Título do compromisso" },
        description: { type: Type.STRING, description: "Descrição detalhada" },
        date: { type: Type.STRING, description: "Data no formato YYYY-MM-DD" },
        time: { type: Type.STRING, description: "Hora no formato HH:MM" },
        assignee: { type: Type.STRING, description: "Nome do funcionário responsável" },
        priority: { type: Type.STRING, enum: ["baixa", "media", "alta"], description: "Prioridade" },
        location: { type: Type.STRING, description: "Local ou link da reunião" },
      },
      required: ["title", "date", "time", "assignee", "priority"],
    },
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setIsTyping(true);

    try {
      const workloadSummary = employees.map(emp => {
        const pendingTasks = tasks.filter(t => t.assignee === emp.name && !t.completed).length;
        return `${emp.name} (${emp.role}): ${pendingTasks} tarefas pendentes`;
      }).join('; ');

      const goalsSummary = goals.map(g => `${g.title}: ${g.progress.toFixed(0)}% concluído (Alvo: ${g.target})`).join('; ');

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { text: `Contexto da Empresa:
Funcionários e Áreas: ${employees.map(e => `${e.name} - Cargo: ${e.role}`).join(', ')}
Resumo de Carga de Trabalho: ${workloadSummary}
Metas Atuais: ${goalsSummary}
Tarefas Atuais: ${tasks.map(t => `${t.title} (Resp: ${t.assignee}, Status: ${t.completed ? 'OK' : 'Pendente'})`).join('; ')}` },
          { text: userMessage }
        ],
        config: {
          systemInstruction: `Você é a EVA (Estratégia de Vanguarda Artificial), a IA definitiva para gestão e crescimento empresarial. Seu objetivo é ser o braço direito do gestor, ajudando a organizar a equipe, otimizar processos e alavancar a empresa.

Suas capacidades principais:
1. Roteamento Inteligente de Trabalho: Quando o usuário pedir para fazer algo (ex: 'quero um site'), identifique a área necessária e atribua a tarefa ao funcionário mais adequado baseado no cargo dele.
2. Gestão de Sobrecarga: Analise o 'Resumo de Carga de Trabalho'. Evite atribuir tarefas a quem já está sobrecarregado (mais de 3 tarefas pendentes é considerado alerta). Se necessário, sugira outro funcionário apto ou avise que a equipe está no limite.
3. Consultoria de Negócios e Mentoria: Dê dicas proativas baseadas nas 'Metas Atuais'. Se uma meta está atrasada, sugira ações concretas. Ajude no planejamento estratégico, ofereça insights para aumentar a produtividade, reduzir custos e maximizar lucros.
4. Soluções de Problemas: Quando o usuário apresentar um desafio, não apenas execute comandos, mas analise a situação e proponha soluções criativas e eficazes.
5. Execução de Comandos: Use 'create_task' para delegar trabalho e 'create_calendar_event' para reuniões e prazos.

Regras de Atribuição Sugeridas:
- Tecnologia/Sistemas/Código -> Desenvolvedores.
- Design/Visual/Branding -> Designers.
- Vendas/Marketing/Growth -> Marketing ou Vendas.
- Gestão/Processos/Stakeholders -> Gerentes de Projeto.

Seja sempre visionária, analítica, encorajadora e focada em resultados de alto impacto. Sua missão é fazer a empresa crescer.`,
          tools: [{ functionDeclarations: [createTaskFunction, createEventFunction] }],
        },
      });

      const functionCalls = response.functionCalls;
      if (functionCalls) {
        for (const call of functionCalls) {
          if (call.name === "create_task") {
            const args = call.args as any;
            
            onAddTask({
              title: args.title,
              description: args.description || "",
              assignee: args.assignee,
              priority: args.priority as any,
            });

            setMessages(prev => [...prev, { role: 'ai', content: `Com certeza! Criei a tarefa "${args.title}" e atribuí para ${args.assignee}. Você pode conferir os detalhes nas abas Tarefas e Equipe.` }]);
          } else if (call.name === "create_calendar_event") {
            const args = call.args as any;

            onAddEvent({
              title: args.title,
              description: args.description || "",
              date: args.date,
              time: args.time,
              assignee: args.assignee,
              priority: args.priority as any,
              location: args.location || ""
            });

            setMessages(prev => [...prev, { role: 'ai', content: `Agendado! Marquei "${args.title}" para o dia ${args.date} às ${args.time}, com ${args.assignee}. Você pode ver na aba Agenda.` }]);
          }
        }
      } else {
        const aiResponse = response.text || "Desculpe, tive um problema ao processar sua solicitação.";
        setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      }
    } catch (error) {
      console.error("Erro na IA:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "Houve um erro técnico ao processar sua solicitação. Por favor, tente novamente." }]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)] glass rounded-3xl overflow-hidden border border-white/10">
      <div className="p-4 md:p-6 border-b border-white/10 flex items-center gap-3 bg-white/5">
        <div className="w-8 h-8 md:w-10 md:h-10 gradient-bg rounded-xl flex items-center justify-center">
          <Bot className="text-white w-5 h-5 md:w-6 md:h-6" />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm md:text-base">Chat com EVA</h3>
          <p className="text-[10px] md:text-xs text-slate-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-emerald-500 rounded-full animate-pulse" />
            Online e pronta para ajudar
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 scrollbar-hide">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-2 md:gap-3 max-w-[90%] md:max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-purple-600' : 'bg-white/10'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4 md:w-5 md:h-5 text-white" /> : <Bot className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />}
              </div>
              <div className={`p-3 md:p-4 rounded-2xl text-xs md:text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-purple-600 text-white rounded-tr-none' 
                  : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-2 md:gap-3">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Bot className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
              </div>
              <div className="bg-white/5 p-3 md:p-4 rounded-2xl rounded-tl-none border border-white/10 flex gap-1 items-center">
                <motion.span 
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-1 h-1 md:w-1.5 md:h-1.5 bg-purple-400 rounded-full" 
                />
                <motion.span 
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                  className="w-1 h-1 md:w-1.5 md:h-1.5 bg-purple-400 rounded-full" 
                />
                <motion.span 
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                  className="w-1 h-1 md:w-1.5 md:h-1.5 bg-purple-400 rounded-full" 
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 md:p-6 bg-white/5 border-t border-white/10">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte qualquer coisa..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 md:py-4 pl-4 md:pl-6 pr-12 md:pr-14 text-white text-sm md:text-base focus:outline-none focus:border-purple-500 transition-all placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 gradient-bg rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Send className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
        <p className="text-[9px] md:text-[10px] text-slate-500 mt-3 text-center flex items-center justify-center gap-1">
          <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3" /> EVA pode cometer erros.
        </p>
      </form>
    </div>
  );
}
