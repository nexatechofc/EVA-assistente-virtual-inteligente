import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, initializeFirebase } from './lib/firebase';
import Header from './components/Header';
import Hero from './components/Hero';
import PlatformTabs from './components/PlatformTabs';
import CTA from './components/CTA';
import WhyEva from './components/WhyEva';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<any>(null);
  const [activeView, setActiveView] = useState<'home' | 'about'>('home');
  const [isLoading, setIsLoading] = useState(true);

  const openLogin = (mode: 'login' | 'register' = 'login') => {
    setLoginMode(mode);
    setIsLoginOpen(true);
  };

  useEffect(() => {
    const init = async () => {
      await initializeFirebase();
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          console.log('Usuário autenticado:', {
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName
          });
        } else {
          console.log('Nenhum usuário autenticado');
        }
        setUser(currentUser);
        setIsLoading(false);
      });
      return unsubscribe;
    };
    
    let unsubscribe: any;
    init().then(unsub => {
      unsubscribe = unsub;
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen selection:bg-purple-500/30">
      <Header 
        onLoginClick={() => openLogin('login')} 
        onRegisterClick={() => openLogin('register')}
        activeView={activeView}
        onViewChange={setActiveView}
      />
      
      <main className={activeView === 'about' ? 'pt-20' : ''}>
        {activeView === 'home' && (
          <>
            <Hero onLoginClick={() => openLogin('login')} onRegisterClick={() => openLogin('register')} />
            <WhyEva />
            <CTA onRegisterClick={() => openLogin('register')} />
          </>
        )}
        {activeView === 'about' && (
          <div className="py-24">
            <div className="max-w-7xl mx-auto px-6 text-center mb-16">
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
                Conheça a <span className="gradient-text">EVA</span>
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Explore como nossa inteligência artificial está revolucionando a gestão empresarial e transformando o futuro do trabalho.
              </p>
            </div>
            <PlatformTabs />
          </div>
        )}
      </main>

      <Footer />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        initialMode={loginMode}
      />
    </div>
  );
}
