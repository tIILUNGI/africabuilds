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
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-primary ring-1 ring-slate-200">
                <img src="/R.png" alt="Logótipo do Canal de Ética" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-base font-bold text-primary">Canal de Ética</p>
                <p className="text-xs text-slate-500">Denúncia confidencial</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Canal institucional para reportar irregularidades com confidencialidade, respeito e acompanhamento do processo.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Utilização</h2>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('new-report')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">
                  Fazer denúncia
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('track-report')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">
                  Acompanhar denúncia
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('how-it-works')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">
                  Como funciona
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Informação</h2>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('privacy')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">
                  Termos de Privacidade
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('code-of-ethics')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">
                  Código de Ética
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Contactos e apoio</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">mail</span>
                <span><span className="block text-slate-500">E-mail</span>etica@organizacao.ao</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">schedule</span>
                <span><span className="block text-slate-500">Horário</span>Seg–Sex, 08:00–17:00</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">location_on</span>
                <span><span className="block text-slate-500">Localização</span>Luanda, Angola</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <button
            type="button"
            onClick={handleSecretAccess}
            className="min-h-[44px] cursor-default text-left select-none"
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
