import React from 'react';
import { type User } from '../../utils/reportsStore';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

interface PublicPageShellProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
  activePage: string;
  children: React.ReactNode;
}

const PublicPageShell: React.FC<PublicPageShellProps> = ({
  onNavigate,
  user,
  onLogout,
  activePage,
  children,
}) => {
  return (
    <div className="flex min-h-screen flex-col bg-background-light text-slate-700">
      <a href="#conteudo-principal" className="skip-link">Saltar para o conteúdo principal</a>
      <SiteHeader onNavigate={onNavigate} user={user} onLogout={onLogout} activePage={activePage} />
      <main id="conteudo-principal" className="flex-1 focus:outline-none" tabIndex={-1}>{children}</main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};

export default PublicPageShell;
