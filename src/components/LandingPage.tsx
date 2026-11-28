import React, { useEffect, useState } from 'react';
import { type User, CATEGORIES } from '../utils/reportsStore';
import PublicPageShell from './layout/PublicPageShell';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const pillars = [
  {
    icon: 'lock',
    title: 'Confidencialidade',
    text: 'O acesso à denúncia é restrito às pessoas responsáveis pelo seu tratamento.',
  },
  {
    icon: 'visibility_off',
    title: 'Anonimato opcional',
    text: 'Pode denunciar sem se identificar e acompanhar o processo por protocolo.',
  },
  {
    icon: 'monitoring',
    title: 'Acompanhamento',
    text: 'Consulte o estado da denúncia a qualquer momento, sem expor detalhes internos.',
  },
  {
    icon: 'balance',
    title: 'Processo imparcial',
    text: 'Triagem, verificação e apuração antes de qualquer conclusão.',
  },
];

const steps = [
  { icon: 'edit_document', title: 'Registar a denúncia', text: 'Descreva os factos num formulário simples e guiado.' },
  { icon: 'shield_lock', title: 'Escolher a proteção', text: 'Denúncia identificada, confidencial ou anónima.' },
  { icon: 'confirmation_number', title: 'Receber o protocolo', text: 'Guarde o código gerado após o envio.' },
  { icon: 'monitoring', title: 'Acompanhar o estado', text: 'Consulte o andamento com o código de protocolo.' },
];

const faqs = [
  {
    q: 'Posso fazer uma denúncia sem me identificar?',
    a: 'Sim. Pode escolher a modalidade anónima. O acompanhamento é feito através do código de protocolo.',
  },
  {
    q: 'Como acompanho a minha denúncia?',
    a: 'Após o envio recebe um protocolo. Use-o na área “Acompanhar denúncia” para consultar o estado do processo.',
  },
  {
    q: 'Quem tem acesso à informação?',
    a: 'Apenas as pessoas autorizadas para o tratamento da denúncia, com dever de confidencialidade.',
  },
  {
    q: 'Uma denúncia é automaticamente considerada verdadeira?',
    a: 'Não. Cada denúncia é analisada com imparcialidade, passando por triagem, verificação e apuração.',
  },
];

const carouselSlides = [
  { src: '/seguranca.png', alt: 'Ambiente institucional seguro' },
  { src: '/dados-conformidade.png', alt: 'Proteção de dados e conformidade' },
  { src: '/crimes.png', alt: 'Combate a irregularidades' },
  { src: '/corrupcao.png', alt: 'Prevenção da corrupção' },
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, user, onLogout }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % carouselSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="landing">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#091420]" aria-labelledby="hero-title">
        <img
          src="/corrupcao.png"
          alt=""
          aria-hidden="true"
          className="hero-photo object-center"
        />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-5 py-20 md:px-8 lg:min-h-[80vh] lg:py-28">
          <div className="max-w-3xl reveal-up">
            <h1 id="hero-title" className="display-title max-w-3xl">
              Denunciar com segurança.
              <span className="block text-emerald-300">Acompanhar com confiança.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-200/90 md:text-lg">
              Registe uma denúncia de forma confidencial, com opção de anonimato, e acompanhe o processo através de um protocolo único.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary !bg-emerald-500 !px-7 !py-3.5 !text-[15px] hover:!bg-emerald-400">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit_document</span>
                Fazer denúncia
              </button>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">search</span>
                Acompanhar denúncia
              </button>
            </div>

            <p className="mt-10 text-xs font-medium tracking-wide text-slate-300/80">
              Confidencial · Anónimo opcional · Acompanhamento por protocolo
            </p>
          </div>
        </div>
      </section>

      {/* CARROSSEL */}
      <section className="bg-white py-10 md:py-14" aria-labelledby="destaques-title">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 id="destaques-title" className="sr-only">Destaques</h2>
          <div
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/7] md:aspect-[21/8]">
              {carouselSlides.map((item, i) => (
                <img
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    i === slide ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden={i !== slide}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 to-transparent p-4 md:p-5">
                <p className="text-sm font-medium text-white">{carouselSlides[slide].alt}</p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Imagem anterior"
              onClick={() => setSlide((s) => (s - 1 + carouselSlides.length) % carouselSlides.length)}
              className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow transition hover:bg-white"
            >
              <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
            </button>
            <button
              type="button"
              aria-label="Imagem seguinte"
              onClick={() => setSlide((s) => (s + 1) % carouselSlides.length)}
              className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow transition hover:bg-white"
            >
              <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
            </button>

            <div className="absolute bottom-4 right-4 flex gap-2">
              {carouselSlides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ir para imagem ${i + 1}`}
                  aria-current={i === slide}
                  onClick={() => setSlide(i)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    i === slide ? 'bg-white' : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GARANTIAS */}
      <section className="bg-white py-14 md:py-20" aria-labelledby="garantias-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="garantias-title" className="sr-only">Garantias do canal</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <article key={p.title} className={`feature-card reveal-up reveal-delay-${Math.min(i + 1, 4)}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">{p.icon}</span>
                </div>
                <h3 className="text-base font-semibold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="border-y border-slate-200 bg-background-light py-16 md:py-24" aria-labelledby="sobre-title">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div className="reveal-up">
            <div className="image-frame premium-shadow">
              <img
                src="/dados-conformidade.png"
                alt="Proteção de dados e conformidade no tratamento de denúncias"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div>
            <p className="section-kicker">Sobre o canal</p>
            <h2 id="sobre-title" className="section-title mt-5">
              Um canal para reportar irregularidades com responsabilidade.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              O Canal de Ética permite a funcionários, colaboradores e cidadãos reportar situações irregulares sem depender da hierarquia envolvida e sem exposição pública.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Cada denúncia é registada, triada e verificada por pessoas autorizadas. O denunciante recebe um protocolo e pode acompanhar o estado do processo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('how-it-works')} className="btn-primary">
                Como funciona
              </button>
              <button type="button" onClick={() => onNavigate('code-of-ethics')} className="btn-secondary">
                Código de Ética
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="processo-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Como funciona</p>
            <h2 id="processo-title" className="section-title mt-5">Do registo ao acompanhamento.</h2>
            <p className="section-lead">Quatro passos, sem burocracia desnecessária.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <article key={step.title} className="feature-card">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">{step.icon}</span>
                  </div>
                  <span className="text-3xl font-bold text-slate-100" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="text-base font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="border-y border-slate-200 bg-background-light py-16 md:py-24" aria-labelledby="categorias-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Categorias</p>
            <h2 id="categorias-title" className="section-title mt-5">O que pode denunciar.</h2>
            <p className="section-lead">Seleccione a categoria que melhor descreve a situação.</p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="group rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-card">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-primary transition group-hover:bg-brand-green-soft group-hover:text-brand-green">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{cat.icon}</span>
                </div>
                <h3 className="font-semibold text-primary">{cat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Perguntas frequentes</p>
            <h2 id="faq-title" className="section-title mt-5">Dúvidas frequentes.</h2>
            <p className="section-lead">Informação essencial antes de denunciar.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              const contentId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={faq.q} className="rounded-xl border border-slate-200 bg-white">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={open}
                      aria-controls={contentId}
                      onClick={() => setOpenFaq(open ? null : index)}
                    >
                      <span className="text-[15px] font-semibold text-primary">{faq.q}</span>
                      <span className={`material-symbols-outlined shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                  </h3>
                  <div id={contentId} role="region" aria-labelledby={buttonId} hidden={!open} className="px-5 pb-5">
                    <p className="text-[15px] leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden bg-[#091420] py-16 md:py-24" aria-labelledby="cta-title">
        <div className="absolute inset-0 opacity-45" aria-hidden="true">
          <img src="/corrupcao.png" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#091420] via-[#091420]/88 to-[#091420]/55" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 id="cta-title" className="text-3xl font-bold tracking-[-0.02em] text-white md:text-4xl">
                Precisa de reportar uma situação?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90">
                O canal está disponível para funcionários, colaboradores e cidadãos.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary !bg-emerald-500 hover:!bg-emerald-400">
                Fazer denúncia
              </button>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Acompanhar denúncia
              </button>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default LandingPage;
