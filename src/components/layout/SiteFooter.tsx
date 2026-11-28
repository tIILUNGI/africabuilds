import React, { useRef } from 'react';

interface SiteFooterProps {
  onNavigate: (page: string) => void;
}

const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Acesso camuflado: 2 cliques rápidos no © */
  const handleSecretAccess = () => {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);
    if (clickCount.current >= 2) {
      clickCount.current = 0;
      onNavigate('login');
    }
  };

  return (
    <footer className="border-t border-fluent-border bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg">
                <img src="/R.png" alt="" className="h-full w-full object-cover" />
              </div>
              <p className="text-sm font-bold text-primary">Canal de Ética</p>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500">
              Canal confidencial para reportar irregularidades com protecção da identidade e acompanhamento do processo.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Utilização</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('new-report')} className="hover:text-accent-emerald">
                  Registar denúncia
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('track-report')} className="hover:text-accent-emerald">
                  Verificar protocolo
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('how-it-works')} className="hover:text-accent-emerald">
                  Como funciona
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Informação</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-accent-emerald">
                  Termos de Privacidade
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('code-of-ethics')} className="hover:text-accent-emerald">
                  Código de Ética
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-fluent-border pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <button
            type="button"
            onClick={handleSecretAccess}
            className="cursor-default text-left text-xs text-slate-400 select-none"
            title=""
          >
            © {new Date().getFullYear()} Canal de Ética. Todos os direitos reservados.
          </button>
          <p>Confidencialidade · Integridade · Responsabilidade</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
