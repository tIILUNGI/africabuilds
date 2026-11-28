import React, { useState } from 'react';
import { type User } from '../../utils/reportsStore';

interface SiteHeaderProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
  activePage?: string;
}

const navLinks = [
  { page: 'how-it-works', label: 'Como funciona' },
  { page: 'code-of-ethics', label: 'Código de Ética' },
  { page: 'privacy', label: 'Privacidade' },
];

const SiteHeader: React.FC<SiteHeaderProps> = ({ onNavigate, user, onLogout, activePage = 'landing' }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page: string) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="glass-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex min-h-[44px] items-center gap-3 rounded-lg text-left"
          aria-label="Ir para a página inicial do Canal de Ética"
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-primary ring-1 ring-slate-200">
            <img src="/R.png" alt="Logótipo do Canal de Ética" className="h-full w-full object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-base font-bold tracking-tight text-primary">Canal de Ética</p>
            <p className="text-xs text-slate-500">Denúncia confidencial e segura</p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => onNavigate(link.page)}
              className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activePage === link.page
                  ? 'bg-slate-100 text-primary'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-primary'
              }`}
              aria-current={activePage === link.page ? 'page' : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-700">{user.fullName}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="min-h-[44px] text-xs font-medium text-slate-500 hover:text-rose-700"
                >
                  Terminar sessão
                </button>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white" aria-hidden="true">
                {user.fullName.charAt(0)}
              </div>
              <button
                type="button"
                onClick={() => onNavigate(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                className="btn-primary !px-4 !py-2"
              >
                Painel
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-primary"
              >
                Acompanhar denúncia
              </button>
              <button
                type="button"
                onClick={() => onNavigate('new-report')}
                className="btn-primary"
              >
                Fazer denúncia
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-primary hover:bg-slate-100 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          <span className="material-symbols-outlined" aria-hidden="true">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div id="menu-mobile" className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {navLinks.map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => go(link.page)}
                className={`min-h-[44px] rounded-lg px-3 py-2.5 text-left text-[15px] ${
                  activePage === link.page ? 'bg-slate-100 font-semibold text-primary' : 'text-slate-700 hover:bg-slate-100'
                }`}
                aria-current={activePage === link.page ? 'page' : undefined}
              >
                {link.label}
              </button>
            ))}
            <hr className="my-2 border-slate-200" />
            <button type="button" onClick={() => go('new-report')} className="btn-primary justify-center">
              Fazer denúncia
            </button>
            <button
              type="button"
              onClick={() => go('track-report')}
              className="btn-secondary justify-center"
            >
              Acompanhar denúncia
            </button>
            {user && (
              <button
                type="button"
                onClick={() => go(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                className="min-h-[44px] rounded-lg px-3 py-2.5 text-left text-[15px] text-slate-700 hover:bg-slate-100"
              >
                O meu painel
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
