import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Cpu, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, googleProvider, db } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
};

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export default function LoginModal({ isOpen, onClose, initialMode = 'login' }: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(initialMode === 'register');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setIsRegistering(initialMode === 'register');
      setError(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, initialMode]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setError(null);
    
    try {
      if (isRegistering) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // Create user document in Firestore
        const userPath = `users/${userCredential.user.uid}`;
        const userData = {
          email: userCredential.user.email,
          createdAt: serverTimestamp(),
          role: 'user',
          displayName: userCredential.user.displayName || email.split('@')[0]
        };
        console.log('Tentando salvar dados no Firestore:', { path: userPath, data: userData });
        try {
          await setDoc(doc(db, 'users', userCredential.user.uid), userData);
          console.log('Dados do usuário salvos com sucesso no Firestore (Email Auth)');
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.WRITE, userPath);
        }
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onClose();
    } catch (err: any) {
      console.error('Erro de autenticação:', err);
      let message = 'Ocorreu um erro ao processar sua solicitação.';
      
      // Tentar extrair erro do Firestore se for o caso
      try {
        const fsError = JSON.parse(err.message);
        if (fsError.error) {
          message = `Erro ao salvar dados no banco: ${fsError.error}`;
          setError(message);
          setIsLoading(false);
          return;
        }
      } catch (e) {
        // Não é um erro JSON do Firestore, segue com erros de Auth
      }

      if (err.code === 'auth/operation-not-allowed') {
        message = 'O login com e-mail/senha não está habilitado no Console do Firebase. Por favor, habilite-o ou use o Google.';
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        message = 'Usuário não encontrado ou senha incorreta. Se você ainda não tem uma conta, por favor, registre-se primeiro.';
      } else if (err.code === 'auth/wrong-password') {
        message = 'Senha incorreta. Tente novamente.';
      } else if (err.code === 'auth/email-already-in-use') {
        message = 'Este e-mail já está em uso.';
      } else if (err.code === 'auth/weak-password') {
        message = 'A senha deve ter pelo menos 6 caracteres.';
      } else if (err.code === 'auth/invalid-email') {
        message = 'E-mail inválido.';
      }
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      
      // Check if user document exists, if not create it
      const userPath = `users/${result.user.uid}`;
      const userData = {
        email: result.user.email,
        createdAt: serverTimestamp(),
        role: 'user',
        displayName: result.user.displayName,
        photoURL: result.user.photoURL
      };
      console.log('Tentando salvar dados no Firestore (Google):', { path: userPath, data: userData });
      try {
        const userDoc = await getDoc(doc(db, 'users', result.user.uid));
        if (!userDoc.exists()) {
          await setDoc(doc(db, 'users', result.user.uid), userData);
          console.log('Dados do usuário salvos com sucesso no Firestore (Google Auth)');
        }
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.WRITE, userPath);
      }
      
      onClose();
    } catch (err: any) {
      console.error('Erro Google Auth:', err);
      setError('Erro ao entrar com Google. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
          />
          
          <div className="min-h-full flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass p-8 rounded-[2rem] shadow-2xl"
            >
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-600/30 rounded-full blur-[64px] -z-10" />

              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

            <div className="flex flex-col items-center mb-8">
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4">
                <Cpu className="text-white w-7 h-7" />
              </div>
              <h2 className="text-2xl font-display font-bold">
                {isRegistering ? 'Crie sua conta' : 'Acesse sua conta'}
              </h2>
              <p className="text-slate-400 text-sm">
                {isRegistering ? 'Comece sua jornada com a EVA' : 'Bem-vindo de volta à EVA'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs text-center">
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleAuth}>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Senha
                  </label>
                  <button type="button" className="text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-widest">
                    Esqueci minha senha
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button 
                disabled={isLoading}
                className="w-full py-4 rounded-xl gradient-bg text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {isRegistering ? 'Criar Conta' : 'Entrar'}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-4">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <span className="relative px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-950">Ou continue com</span>
              </div>

              <button
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full py-3 rounded-xl border border-white/10 text-white font-bold flex items-center justify-center gap-3 hover:bg-white/5 transition-all disabled:opacity-50"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                Google
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-4 items-center">
              <p className="text-sm text-slate-400">
                <button 
                  onClick={() => {
                    setIsRegistering(!isRegistering);
                    setError(null);
                  }}
                  className="text-white font-bold hover:underline"
                >
                  {isRegistering ? 'Já tenho conta' : 'Ainda não tenho conta'}
                </button>
              </p>
              
              <button 
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white font-bold transition-all text-sm uppercase tracking-widest"
              >
                Sair
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )}
  </AnimatePresence>
);
}
