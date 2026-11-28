import React from 'react';
import { type User } from '../../utils/reportsStore';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import type { Lang } from '../../App';

interface PublicPageShellProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
  activePage: string;
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
  children: React.ReactNode;
}

const PublicPageShell: React.FC<PublicPageShellProps> = ({
  onNavigate,
  user,
  onLogout,
  activePage,
  lang = 'pt',
  onLangChange,
  children,
}) => {
  const t = lang === 'en'
    ? { skip: 'Skip to main content' }
    : { skip: 'Saltar para o conteúdo principal' };
  return (
    <div className="flex min-h-screen flex-col bg-background-light text-slate-700">
      <a href="#conteudo-principal" className="skip-link">{t.skip}</a>
      <SiteHeader onNavigate={onNavigate} user={user} onLogout={onLogout} activePage={activePage} lang={lang} onLangChange={onLangChange} />
      <main id="conteudo-principal" className="flex-1 focus:outline-none" tabIndex={-1}>{children}</main>
      <SiteFooter onNavigate={onNavigate} lang={lang} />
    </div>
  );
};

export default PublicPageShell;
