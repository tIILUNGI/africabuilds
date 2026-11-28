import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Shield, ArrowLeft } from 'lucide-react';
import { reportsStore, type User } from '../utils/reportsStore';

interface LoginProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (isRegistering) {
        const existing = reportsStore.getUserByEmail(email);
        if (existing) {
          setError('Este e-mail já está registado.');
          setIsLoading(false);
          return;
        }
        const newUser: User = {
          id: crypto.randomUUID(),
          email,
          fullName,
          role: 'user',
          createdAt: new Date().toISOString(),
        };
        reportsStore.saveUser(newUser);
        if (remember) localStorage.setItem('canal_etica_remember', email);
        onLogin(newUser);
      } else {
        const user = reportsStore.getUserByEmail(email);
        if (user && (password === 'admin123' || password === 'user123' || !isRegistering)) {
          if (remember) localStorage.setItem('canal_etica_remember', email);
          onLogin(user);
        } else {
          setError('Credenciais inválidas.');
        }
      }
      setIsLoading(false);
    }, 900);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-12">
      {/* Fundo */}
      <div className="absolute inset-0">
        <img src="/crimes.png" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-black/70" />
      </div>

      <button
        type="button"
        onClick={onBack}
        className="absolute left-4 top-4 z-30 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white md:left-8 md:top-8"
      >
        <ArrowLeft size={16} />
        Voltar
      </button>

      <div className="relative z-20 w-full max-w-md animate-in">
        <div className="rounded-2xl border border-white/10 bg-black/50 p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 h-16 w-16 overflow-hidden rounded-full ring-2 ring-white/20">
              <img src="/R.png" alt="Canal de Ética" className="h-full w-full object-cover" />
            </div>
            <h2 className="text-2xl font-bold text-white">Canal de Ética</h2>
            <p className="mt-2 text-sm text-white/65">
              {isRegistering
                ? 'Crie uma conta para acompanhar as suas denúncias'
                : 'Acesso reservado a utilizadores autorizados'}
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-rose-400/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegistering && (
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                  <Shield size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white placeholder-white/45 outline-none transition focus:border-accent-emerald/60"
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                <Mail size={18} />
              </div>
              <input
                type="email"
                placeholder="Endereço de e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white placeholder-white/45 outline-none transition focus:border-accent-emerald/60"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Palavra-passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-10 text-sm text-white placeholder-white/45 outline-none transition focus:border-accent-emerald/60"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {!isRegistering && (
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-white/70">
                  <button
                    type="button"
                    onClick={() => setRemember(!remember)}
                    className={`relative h-5 w-10 rounded-full transition ${remember ? 'bg-accent-emerald' : 'bg-white/20'}`}
                    aria-pressed={remember}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition ${
                        remember ? 'translate-x-5' : ''
                      }`}
                    />
                  </button>
                  Lembrar-me
                </label>
                <span className="text-sm text-white/40">Acesso interno</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-accent-emerald py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading
                ? 'A autenticar...'
                : isRegistering
                  ? 'Criar conta'
                  : 'Entrar no sistema'}
            </button>
          </form>

          <div className="mt-8 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-white/55">
              {isRegistering ? 'Já tem conta?' : 'Precisa de uma conta de cidadão?'}
            </p>
            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="mt-1 text-sm font-semibold text-white transition hover:text-accent-emerald"
            >
              {isRegistering ? 'Fazer login' : 'Criar conta'}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Canal de Ética. Acesso monitorizado.
        </p>
      </div>
    </div>
  );
};

export default Login;
