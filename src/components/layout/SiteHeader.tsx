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

  return (
    <header className="glass-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-primary">
            <img src="/R.png" alt="" className="h-full w-full object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-primary md:text-base">Canal de Ética</p>
            <p className="text-[11px] text-slate-500">Denúncia confidencial</p>
          </div>
        </button>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => onNavigate(link.page)}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === link.page
                  ? 'bg-fluent-gray font-semibold text-primary'
                  : 'text-slate-600 hover:bg-fluent-gray hover:text-primary'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <div className="flex items-center gap-3 border-l border-fluent-border pl-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-700">{user.fullName}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-xs text-slate-500 hover:text-rose-600"
                >
                  Terminar sessão
                </button>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                {user.fullName.charAt(0)}
              </div>
              <button
                type="button"
                onClick={() => onNavigate(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                className="btn-primary !py-2"
              >
                Painel
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-fluent-gray"
              >
                Verificar protocolo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('new-report')}
                className="btn-primary"
              >
                Registar denúncia
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-primary hover:bg-fluent-gray md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-fluent-border bg-white px-5 py-3 md:hidden">
          <div className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate(link.page);
                }}
                className="rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-fluent-gray"
              >
                {link.label}
              </button>
            ))}
            <hr className="my-2 border-fluent-border" />
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('new-report');
              }}
              className="btn-primary justify-start"
            >
              Registar denúncia
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('track-report');
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-fluent-gray"
            >
              Verificar protocolo
            </button>
            {user && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
                }}
                className="rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-fluent-gray"
              >
                O meu painel
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
