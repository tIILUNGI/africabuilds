import React, { useState } from 'react';
import { type User } from '../../utils/reportsStore';
import type { Lang } from '../../App';

interface SiteHeaderProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
  activePage?: string;
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
}

const copy = {
  pt: {
    homeAria: 'Ir para a página inicial do Canal de Ética',
    brand: 'Canal de Ética',
    tagline: 'Denúncia confidencial e segura',
    nav: 'Navegação principal',
    mobileNav: 'Navegação móvel',
    links: [
      { page: 'how-it-works', label: 'Como funciona' },
      { page: 'code-of-ethics', label: 'Código de Ética' },
      { page: 'privacy', label: 'Privacidade' },
    ],
    track: 'Acompanhar denúncia',
    report: 'Fazer denúncia',
    logout: 'Terminar sessão',
    panel: 'Painel',
    myPanel: 'O meu painel',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    lang: 'Idioma',
  },
  en: {
    homeAria: 'Go to Ethics Channel home page',
    brand: 'Ethics Channel',
    tagline: 'Confidential and secure reporting',
    nav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    links: [
      { page: 'how-it-works', label: 'How it works' },
      { page: 'code-of-ethics', label: 'Code of Ethics' },
      { page: 'privacy', label: 'Privacy' },
    ],
    track: 'Track report',
    report: 'Submit report',
    logout: 'Sign out',
    panel: 'Dashboard',
    myPanel: 'My dashboard',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    lang: 'Language',
  },
} as const;

const SiteHeader: React.FC<SiteHeaderProps> = ({ onNavigate, user, onLogout, activePage = 'landing', lang = 'pt', onLangChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  const go = (page: string) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const LangToggle = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex items-center gap-1 ${mobile ? '' : 'border-l border-slate-200 pl-3 ml-1'}`} aria-label={t.lang}>
      {(['pt', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onLangChange?.(l)}
          className={`min-h-[36px] rounded-md px-2.5 text-xs font-semibold transition ${
            lang === l ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-primary'
          }`}
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header className="glass-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex min-h-[44px] items-center gap-3 rounded-lg text-left"
          aria-label={t.homeAria}
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-primary ring-1 ring-slate-200">
            <img src="/R.png" alt={t.brand} className="h-full w-full object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-base font-bold tracking-tight text-primary">{t.brand}</p>
            <p className="text-xs text-slate-500">{t.tagline}</p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav}>
          {t.links.map((link) => (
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
                  {t.logout}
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
                {t.panel}
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-primary"
              >
                {t.track}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('new-report')}
                className="btn-primary"
              >
                {t.report}
              </button>
            </>
          )}
          <LangToggle />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-primary hover:bg-slate-100 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          <span className="material-symbols-outlined" aria-hidden="true">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div id="menu-mobile" className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label={t.mobileNav}>
            {t.links.map((link) => (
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
              {t.report}
            </button>
            <button
              type="button"
              onClick={() => go('track-report')}
              className="btn-secondary justify-center"
            >
              {t.track}
            </button>
            {user && (
              <button
                type="button"
                onClick={() => go(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
                className="min-h-[44px] rounded-lg px-3 py-2.5 text-left text-[15px] text-slate-700 hover:bg-slate-100"
              >
                {t.myPanel}
              </button>
            )}
            <div className="pt-2">
              <LangToggle mobile />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;