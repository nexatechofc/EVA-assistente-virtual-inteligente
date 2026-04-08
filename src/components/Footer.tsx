import { Cpu, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16 text-center sm:text-left">
          <div className="col-span-1 sm:col-span-2 md:col-span-1 flex flex-col items-center sm:items-start">
            <a href="#home" className="flex items-center mb-6">
              <img 
                src="/input_file_3.png" 
                alt="EVA Logo" 
                className="h-10 md:h-12 object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              A inteligência artificial que transforma a gestão do seu negócio e potencializa o crescimento da sua equipe.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/nexatechofc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="text-xs font-bold">@nexatechofc</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 md:mb-6">Plataforma</h4>
            <ul className="space-y-3 md:space-y-4 text-sm text-slate-400">
              <li><a href="#platform-details" className="hover:text-white transition-colors">Sobre a EVA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Segurança</a></li>
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-2">
            <h4 className="font-bold text-white mb-4 md:mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Receba dicas de gestão e IA no seu e-mail.</p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto sm:mx-0">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500"
              />
              <button className="px-6 py-3 rounded-xl bg-white text-slate-950 text-sm font-bold hover:bg-slate-200 transition-colors">
                Inscrever
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] md:text-xs text-slate-500 text-center md:text-left">
          <p>© 2026 EVA – Secretária Virtual Inteligente. Todos os direitos reservados.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
