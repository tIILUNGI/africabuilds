import React, { useRef } from 'react';
import type { Lang } from '../../App';

interface SiteFooterProps {
  onNavigate: (page: string) => void;
  lang?: Lang;
}

const copy = {
  pt: {
    brand: 'Canal de Ética',
    tagline: 'Denúncia confidencial',
    desc: 'Canal institucional para reportar irregularidades com confidencialidade, respeito e acompanhamento do processo.',
    use: 'Utilização',
    info: 'Informação',
    contacts: 'Contactos e apoio',
    report: 'Fazer denúncia',
    track: 'Acompanhar denúncia',
    how: 'Como funciona',
    privacy: 'Termos de Privacidade',
    ethics: 'Código de Ética',
    email: 'E-mail',
    hours: 'Horário',
    hoursValue: 'Seg–Sex, 08:00–17:00',
    location: 'Localização',
    rights: 'Todos os direitos reservados.',
    values: 'Confidencialidade · Integridade · Responsabilidade',
  },
  en: {
    brand: 'Ethics Channel',
    tagline: 'Confidential reporting',
    desc: 'An institutional channel to report irregularities with confidentiality, respect, and process follow-up.',
    use: 'Use',
    info: 'Information',
    contacts: 'Contacts & support',
    report: 'Submit report',
    track: 'Track report',
    how: 'How it works',
    privacy: 'Privacy Policy',
    ethics: 'Code of Ethics',
    email: 'Email',
    hours: 'Hours',
    hoursValue: 'Mon–Fri, 08:00–17:00',
    location: 'Location',
    rights: 'All rights reserved.',
    values: 'Confidentiality · Integrity · Responsibility',
  },
} as const;

const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate, lang = 'pt' }) => {
  const t = copy[lang];
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
                <img src="/R.png" alt={t.brand} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-base font-bold text-primary">{t.brand}</p>
                <p className="text-xs text-slate-500">{t.tagline}</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">{t.desc}</p>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{t.use}</h2>
            <ul className="space-y-1 text-sm text-slate-600">
              <li><button type="button" onClick={() => onNavigate('new-report')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">{t.report}</button></li>
              <li><button type="button" onClick={() => onNavigate('track-report')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">{t.track}</button></li>
              <li><button type="button" onClick={() => onNavigate('how-it-works')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">{t.how}</button></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{t.info}</h2>
            <ul className="space-y-1 text-sm text-slate-600">
              <li><button type="button" onClick={() => onNavigate('privacy')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">{t.privacy}</button></li>
              <li><button type="button" onClick={() => onNavigate('code-of-ethics')} className="min-h-[44px] py-2 text-left hover:text-brand-green hover:underline">{t.ethics}</button></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{t.contacts}</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">mail</span>
                <span><span className="block text-slate-500">{t.email}</span>etica@organizacao.ao</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">schedule</span>
                <span><span className="block text-slate-500">{t.hours}</span>{t.hoursValue}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-brand-green" aria-hidden="true">location_on</span>
                <span><span className="block text-slate-500">{t.location}</span>Luanda, Angola</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <button type="button" onClick={handleSecretAccess} className="min-h-[44px] cursor-default text-left select-none" title="">
            © {new Date().getFullYear()} {t.brand}. {t.rights}
          </button>
          <p>{t.values}</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;