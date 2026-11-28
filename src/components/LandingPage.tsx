import React, { useEffect, useState } from 'react';
import { BriefcaseBusiness, Camera, CirclePlay, CodeXml, Globe, Mail, UsersRound } from 'lucide-react';
import { type User, CATEGORIES, REPORT_TYPES, PROCESS_PIPELINE } from '../utils/reportsStore';
import PublicPageShell from './layout/PublicPageShell';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const slideCopy = [
  {
    title: 'Integridade e transparência',
    text: 'Um canal seguro para denúncias confidenciais e anónimas. Protegemos a sua identidade enquanto ajudamos a manter padrões éticos.',
    image: '/crimes.png',
  },
  {
    title: 'Corrupção e fraude',
    text: 'Reportar subornos, desvios ou falsificações protege recursos e reforça a confiança nas organizações.',
    image: '/corrupcao.png',
  },
  {
    title: 'Assédio no ambiente de trabalho',
    text: 'Ninguém deve sofrer humilhação ou conduta imprópria. Denunciar de boa-fé é o primeiro passo para interromper o ciclo.',
    image: '/assedio.png',
  },
  {
    title: 'Abuso de poder',
    text: 'Quando a autoridade é usada para prejudicar pessoas ou processos, a denúncia responsável ajuda a restaurar o equilíbrio.',
    image: '/abuso-poder.png',
  },
  {
    title: 'Discriminação',
    text: 'Tratamento desigual por raça, género, religião ou origem mina a dignidade. O canal dá voz a quem é silenciado.',
    image: '/discriminacao.png',
  },
  {
    title: 'Segurança e protecção',
    text: 'Ameaças, intimidação ou violência no contexto laboral devem ser reportadas com confidencialidade.',
    image: '/seguranca.png',
  },
  {
    title: 'Dados e conformidade',
    text: 'Fugas de informação, manipulação de registos ou violações de conformidade colocam pessoas e organizações em risco.',
    image: '/dados-conformidade.png',
  },
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, user, onLogout }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slideCopy.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = slideCopy[active];

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="landing">
      {/* Hero: fundo carrossel + R.png no círculo */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <div className="absolute inset-0 bg-primary">
          {slideCopy.map((item, index) => (
            <img
              key={item.image}
              src={item.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === active ? 'opacity-50' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/88 to-primary/55" />
        </div>

        <div className="relative z-10 w-full">
          <div className="mx-auto max-w-7xl px-6 pb-16 pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-2xl space-y-7 animate-in">
                <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
                  {slide.title.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="text-accent-emerald">{slide.title.split(' ').slice(-1)}</span>
                </h1>
                <p className="max-w-xl text-lg font-medium leading-relaxed text-white/80">
                  {slide.text}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">
                    <span className="material-symbols-outlined text-[20px]">edit_document</span>
                    Registar denúncia
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('track-report')}
                    className="btn-secondary"
                  >
                    <span className="material-symbols-outlined text-[20px]">search</span>
                    Acompanhar processo
                  </button>
                </div>
                <div className="flex gap-2 pt-2">
                  {slideCopy.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Slide ${index + 1}`}
                      onClick={() => setActive(index)}
                      className={`h-1.5 rounded-full transition-all ${
                        index === active ? 'w-8 bg-accent-emerald' : 'w-3 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="hidden justify-center lg:flex">
                <div className="relative">
                  <div className="absolute -inset-6 rounded-full bg-accent-emerald/10 blur-2xl" />
                  <img
                    src="/R.png"
                    alt="Denúncia Anónima"
                    className="relative h-72 w-72 rounded-full object-cover shadow-2xl ring-4 ring-white/15 md:h-80 md:w-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de denúncia */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-primary">Escolha como denunciar</h2>
            <p className="mt-3 text-slate-500">
              Três modalidades. A mesma seriedade no tratamento.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {REPORT_TYPES.map((type) => (
              <article key={type.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                  <span className="material-symbols-outlined text-2xl">{type.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-primary">{type.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{type.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="bg-background-light">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-primary">O que pode ser denunciado</h2>
            <p className="mt-3 text-slate-500">Categorias simples para enquadrar a irregularidade.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-accent-emerald">
                  <span className="material-symbols-outlined">{cat.icon}</span>
                </div>
                <h3 className="font-bold text-primary">{cat.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Acompanhamento */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-primary">Acompanhe o que aconteceu</h2>
              <p className="mt-4 text-slate-500 leading-relaxed">
                Depois de denunciar, recebe um código (exemplo: ANG-2026-004821). Volte ao sistema e consulte o estado
                sem ver detalhes confidenciais da investigação. Assim evita o silêncio após a denúncia.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent-emerald"
              >
                Verificar protocolo
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 md:p-8">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Estados do processo</p>
              <div className="mt-6 space-y-4">
                {['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'].map((step, i) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                      {i + 1}
                    </div>
                    <div className="flex-1 border-b border-slate-200 pb-3">
                      <p className="font-bold text-primary">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protecção falsas denúncias */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight">Protecção para todos</h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              Uma denúncia não é automaticamente considerada verdadeira. O canal protege o denunciante de boa-fé
              e também quem é acusado injustamente.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {PROCESS_PIPELINE.map((step, i) => (
              <React.Fragment key={step}>
                <span className="rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold">{step}</span>
                {i < PROCESS_PIPELINE.length - 1 && (
                  <span className="flex items-center text-white/40">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm text-white/55">
            Denúncias deliberadamente falsas podem ser tratadas como violação das regras do canal.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black text-primary">Pronto para registar uma denúncia?</h2>
            <p className="mt-2 text-sm text-slate-500">Pode ser identificada, confidencial ou anónima.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">
              Iniciar denúncia
            </button>
            <button type="button" onClick={() => onNavigate('how-it-works')} className="btn-secondary">
              Como funciona
            </button>
          </div>
        </div>
      </section>

      {/* Sobre o desenvolvedor */}
      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://avatars.githubusercontent.com/u/177349391?v=4"
              alt="Foto de Ebenezer C Vilola Cangondo"
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />
            <div>
              <h2 className="text-sm font-bold text-white">Ebenezer C Vilola Cangondo</h2>
              <p className="mt-0.5 text-xs text-white/70">
                Jovem desenvolvedor apaixonado por web, UX e inovação.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              { label: 'GitHub', href: 'https://github.com/Ebenezer412', icon: <CodeXml size={15} /> },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ebenezer-vilola-0b1377287/', icon: <BriefcaseBusiness size={15} /> },
              { label: 'Portfólio', href: 'https://ebenezervc.netlify.app/', icon: <Globe size={15} /> },
              { label: 'E-mail', href: 'mailto:ebenezervilola@gmail.com', icon: <Mail size={15} /> },
              { label: 'Facebook', href: 'https://facebook.com/Ebenezer%20Vilola', icon: <UsersRound size={15} /> },
              { label: 'Instagram', href: 'https://instagram.com/ebenezervilola', icon: <Camera size={15} /> },
              { label: 'YouTube', href: 'https://youtube.com/@penselogico412?si=Ar-BiTYcSCTJi3PA', icon: <CirclePlay size={15} /> },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="inline-flex items-center gap-1.5 text-xs text-white/70 transition hover:text-accent-emerald"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default LandingPage;
