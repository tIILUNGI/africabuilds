import React, { useEffect, useState } from 'react';
import { type User, CATEGORIES } from '../utils/reportsStore';
import PublicPageShell from './layout/PublicPageShell';
import type { Lang } from '../App';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
}

const copy = {
  pt: {
    heroTitleA: 'Denunciar com segurança.',
    heroTitleB: 'Acompanhar com confiança.',
    heroDesc: 'Registe uma denúncia de forma confidencial, com opção de anonimato, e acompanhe o processo através de um protocolo único.',
    report: 'Fazer denúncia',
    track: 'Acompanhar denúncia',
    heroNote: 'Confidencial · Anónimo opcional · Acompanhamento por protocolo',
    slideLabels: ['Ambiente institucional seguro', 'Proteção de dados e conformidade', 'Combate a irregularidades', 'Prevenção da corrupção'],
    guarantees: 'Garantias do canal',
    pillars: [
      { icon: 'lock', title: 'Confidencialidade', text: 'O acesso à denúncia é restrito às pessoas responsáveis pelo seu tratamento.' },
      { icon: 'visibility_off', title: 'Anonimato opcional', text: 'Pode denunciar sem se identificar e acompanhar o processo por protocolo.' },
      { icon: 'monitoring', title: 'Acompanhamento', text: 'Consulte o estado da denúncia a qualquer momento, sem expor detalhes internos.' },
      { icon: 'balance', title: 'Processo imparcial', text: 'Triagem, verificação e apuração antes de qualquer conclusão.' },
    ],
    aboutKicker: 'Sobre o canal',
    aboutTitle: 'Um canal para reportar irregularidades com responsabilidade.',
    aboutP1: 'O Canal de Ética permite a funcionários, colaboradores e cidadãos reportar situações irregulares sem depender da hierarquia envolvida e sem exposição pública.',
    aboutP2: 'Cada denúncia é registada, triada e verificada por pessoas autorizadas. O denunciante recebe um protocolo e pode acompanhar o estado do processo.',
    how: 'Como funciona',
    ethics: 'Código de Ética',
    processKicker: 'Como funciona',
    processTitle: 'Do registo ao acompanhamento.',
    processLead: 'Quatro passos, sem burocracia desnecessária.',
    steps: [
      { icon: 'edit_document', title: 'Registar a denúncia', text: 'Descreva os factos num formulário simples e guiado.' },
      { icon: 'shield_lock', title: 'Escolher a proteção', text: 'Denúncia identificada, confidencial ou anónima.' },
      { icon: 'confirmation_number', title: 'Receber o protocolo', text: 'Guarde o código gerado após o envio.' },
      { icon: 'monitoring', title: 'Acompanhar o estado', text: 'Consulte o andamento com o código de protocolo.' },
    ],
    catKicker: 'Categorias',
    catTitle: 'O que pode denunciar.',
    catLead: 'Seleccione a categoria que melhor descreve a situação.',
    cats: {
      corrupcao: { title: 'Corrupção', description: 'Suborno, pagamento ilegal.' },
      fraude: { title: 'Fraude', description: 'Desvio, falsificação, manipulação.' },
      conflito: { title: 'Conflito de interesses', description: 'Favorecimento de familiares ou empresas.' },
      abuso: { title: 'Abuso de poder', description: 'Uso indevido da posição.' },
      assedio: { title: 'Assédio', description: 'Moral, sexual ou profissional.' },
      contratacao: { title: 'Contratação', description: 'Manipulação de concursos e contratos.' },
      recursos: { title: 'Uso de recursos', description: 'Viaturas, dinheiro ou equipamentos usados indevidamente.' },
      outras: { title: 'Outras irregularidades', description: 'Situações que não se enquadram acima.' },
    } as Record<string, { title: string; description: string }>,
    contextKicker: 'Contexto',
    contextTitle: 'Situações que exigem um canal seguro.',
    contextLead: 'O canal existe para dar tratamento responsável a ocorrências sensíveis no ambiente institucional e social.',
    context: [
      { src: '/seguranca.png', alt: 'Segurança institucional', title: 'Segurança e proteção', text: 'Ambientes onde as pessoas precisam de reportar sem medo de exposição.' },
      { src: '/abuso-poder.png', alt: 'Prevenção de abuso de poder', title: 'Abuso e irregularidades', text: 'Situações que exigem apuração responsável e imparcial.' },
      { src: '/discriminacao.png', alt: 'Ambiente de respeito e inclusão', title: 'Respeito e integridade', text: 'Promoção de condutas éticas e tratamento digno para todos.' },
    ],
    faqKicker: 'Perguntas frequentes',
    faqTitle: 'Dúvidas frequentes.',
    faqLead: 'Informação essencial antes de denunciar.',
    faqs: [
      { q: 'Posso fazer uma denúncia sem me identificar?', a: 'Sim. Pode escolher a modalidade anónima. O acompanhamento é feito através do código de protocolo.' },
      { q: 'Como acompanho a minha denúncia?', a: 'Após o envio recebe um protocolo. Use-o na área “Acompanhar denúncia” para consultar o estado do processo.' },
      { q: 'Quem tem acesso à informação?', a: 'Apenas as pessoas autorizadas para o tratamento da denúncia, com dever de confidencialidade.' },
      { q: 'Uma denúncia é automaticamente considerada verdadeira?', a: 'Não. Cada denúncia é analisada com imparcialidade, passando por triagem, verificação e apuração.' },
    ],
    ctaTitle: 'Precisa de reportar uma situação?',
    ctaDesc: 'O canal está disponível para funcionários, colaboradores e cidadãos.',
  },
  en: {
    heroTitleA: 'Report with security.',
    heroTitleB: 'Follow up with confidence.',
    heroDesc: 'Submit a report confidentially, with the option to remain anonymous, and track the process through a unique protocol code.',
    report: 'Submit report',
    track: 'Track report',
    heroNote: 'Confidential · Optional anonymity · Protocol tracking',
    slideLabels: ['Secure institutional environment', 'Data protection and compliance', 'Fighting irregularities', 'Corruption prevention'],
    guarantees: 'Channel guarantees',
    pillars: [
      { icon: 'lock', title: 'Confidentiality', text: 'Access to the report is restricted to those responsible for its handling.' },
      { icon: 'visibility_off', title: 'Optional anonymity', text: 'You can report without identifying yourself and follow up by protocol code.' },
      { icon: 'monitoring', title: 'Follow-up', text: 'Check the report status at any time without exposing internal details.' },
      { icon: 'balance', title: 'Impartial process', text: 'Screening, verification, and assessment before any conclusion.' },
    ],
    aboutKicker: 'About the channel',
    aboutTitle: 'A channel to report irregularities responsibly.',
    aboutP1: 'The Ethics Channel enables employees, collaborators, and citizens to report irregular situations without depending on the involved hierarchy and without public exposure.',
    aboutP2: 'Each report is registered, screened, and verified by authorized people. The reporter receives a protocol code and can track the process status.',
    how: 'How it works',
    ethics: 'Code of Ethics',
    processKicker: 'How it works',
    processTitle: 'From submission to follow-up.',
    processLead: 'Four steps, no unnecessary bureaucracy.',
    steps: [
      { icon: 'edit_document', title: 'Submit the report', text: 'Describe the facts in a simple, guided form.' },
      { icon: 'shield_lock', title: 'Choose protection', text: 'Identified, confidential, or anonymous report.' },
      { icon: 'confirmation_number', title: 'Receive the protocol', text: 'Keep the code generated after submission.' },
      { icon: 'monitoring', title: 'Track status', text: 'Check progress using the protocol code.' },
    ],
    catKicker: 'Categories',
    catTitle: 'What you can report.',
    catLead: 'Select the category that best describes the situation.',
    cats: {
      corrupcao: { title: 'Corruption', description: 'Bribery, illegal payments.' },
      fraude: { title: 'Fraud', description: 'Misappropriation, forgery, manipulation.' },
      conflito: { title: 'Conflict of interest', description: 'Favoritism toward relatives or companies.' },
      abuso: { title: 'Abuse of power', description: 'Improper use of position.' },
      assedio: { title: 'Harassment', description: 'Moral, sexual, or professional.' },
      contratacao: { title: 'Procurement', description: 'Manipulation of tenders and contracts.' },
      recursos: { title: 'Use of resources', description: 'Improper use of vehicles, money, or equipment.' },
      outras: { title: 'Other irregularities', description: 'Situations that do not fit above.' },
    } as Record<string, { title: string; description: string }>,
    contextKicker: 'Context',
    contextTitle: 'Situations that require a safe channel.',
    contextLead: 'The channel exists to responsibly handle sensitive occurrences in institutional and social environments.',
    context: [
      { src: '/seguranca.png', alt: 'Institutional security', title: 'Safety and protection', text: 'Environments where people need to report without fear of exposure.' },
      { src: '/abuso-poder.png', alt: 'Abuse of power prevention', title: 'Abuse and irregularities', text: 'Situations that require responsible and impartial assessment.' },
      { src: '/discriminacao.png', alt: 'Respect and inclusion environment', title: 'Respect and integrity', text: 'Promoting ethical conduct and dignified treatment for everyone.' },
    ],
    faqKicker: 'Frequently asked questions',
    faqTitle: 'Common questions.',
    faqLead: 'Essential information before reporting.',
    faqs: [
      { q: 'Can I submit a report without identifying myself?', a: 'Yes. You can choose the anonymous option. Follow-up is done through the protocol code.' },
      { q: 'How do I track my report?', a: 'After submission you receive a protocol code. Use it in the “Track report” area to check the process status.' },
      { q: 'Who has access to the information?', a: 'Only people authorized to handle the report, with a duty of confidentiality.' },
      { q: 'Is a report automatically considered true?', a: 'No. Each report is analyzed impartially, going through screening, verification, and assessment.' },
    ],
    ctaTitle: 'Need to report a situation?',
    ctaDesc: 'The channel is available to employees, collaborators, and citizens.',
  },
} as const;

const carouselSlides = [
  { src: '/seguranca.png', alt: { pt: 'Ambiente institucional seguro', en: 'Secure institutional environment' } },
  { src: '/dados-conformidade.png', alt: { pt: 'Proteção de dados e conformidade', en: 'Data protection and compliance' } },
  { src: '/crimes.png', alt: { pt: 'Combate a irregularidades', en: 'Fighting irregularities' } },
  { src: '/corrupcao.png', alt: { pt: 'Prevenção da corrupção', en: 'Corruption prevention' } },
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, user, onLogout, lang = 'pt', onLangChange }) => {
  const t = copy[lang];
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
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="landing" lang={lang} onLangChange={onLangChange}>
      <section
        className="relative isolate overflow-hidden bg-[#091420]"
        aria-labelledby="hero-title"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0" aria-hidden="true">
          {carouselSlides.map((item, i) => (
            <img
              key={item.src}
              src={item.src}
              alt=""
              className={`hero-photo object-center transition-opacity duration-[1500ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-5 py-20 md:px-8 lg:min-h-[80vh] lg:py-28">
          <div className="max-w-3xl reveal-up">
            <h1 id="hero-title" className="display-title max-w-3xl">
              {t.heroTitleA}
              <span className="block text-emerald-300">{t.heroTitleB}</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-200/90 md:text-lg">{t.heroDesc}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary !bg-emerald-500 !px-7 !py-3.5 !text-[15px] hover:!bg-emerald-400">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit_document</span>
                {t.report}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">search</span>
                {t.track}
              </button>
            </div>

            <p className="mt-10 text-xs font-medium tracking-wide text-slate-300/80">{t.heroNote}</p>
          </div>

          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 md:bottom-8">
            {carouselSlides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-label={`${lang === 'en' ? 'Background image' : 'Imagem de fundo'} ${i + 1}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
                className={`h-2 rounded-full transition-all ${i === slide ? 'w-8 bg-emerald-400' : 'w-2 bg-white/45 hover:bg-white/70'}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20" aria-labelledby="garantias-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="garantias-title" className="sr-only">{t.guarantees}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((p, i) => (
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

      <section className="border-y border-slate-200 bg-background-light py-16 md:py-24" aria-labelledby="sobre-title">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div className="reveal-up">
            <div className="image-frame premium-shadow">
              <img src="/dados-conformidade.png" alt={lang === 'en' ? 'Data protection and compliance in report handling' : 'Proteção de dados e conformidade no tratamento de denúncias'} className="h-auto w-full" />
            </div>
          </div>
          <div>
            <p className="section-kicker">{t.aboutKicker}</p>
            <h2 id="sobre-title" className="section-title mt-5">{t.aboutTitle}</h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">{t.aboutP1}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.aboutP2}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('how-it-works')} className="btn-primary">{t.how}</button>
              <button type="button" onClick={() => onNavigate('code-of-ethics')} className="btn-secondary">{t.ethics}</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="processo-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">{t.processKicker}</p>
            <h2 id="processo-title" className="section-title mt-5">{t.processTitle}</h2>
            <p className="section-lead">{t.processLead}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, i) => (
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

      <section className="border-y border-slate-200 bg-background-light py-16 md:py-24" aria-labelledby="categorias-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">{t.catKicker}</p>
            <h2 id="categorias-title" className="section-title mt-5">{t.catTitle}</h2>
            <p className="section-lead">{t.catLead}</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const c = t.cats[cat.id] || { title: cat.title, description: cat.description };
              return (
                <article key={cat.id} className="group rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-card">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-primary transition group-hover:bg-brand-green-soft group-hover:text-brand-green">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{cat.icon}</span>
                  </div>
                  <h3 className="font-semibold text-primary">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="contexto-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">{t.contextKicker}</p>
            <h2 id="contexto-title" className="section-title mt-5">{t.contextTitle}</h2>
            <p className="section-lead">{t.contextLead}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.context.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img src={item.src} alt={item.alt} className="h-52 w-full object-cover sm:h-56" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-background-light py-16 md:py-24" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">{t.faqKicker}</p>
            <h2 id="faq-title" className="section-title mt-5">{t.faqTitle}</h2>
            <p className="section-lead">{t.faqLead}</p>
          </div>
          <div className="space-y-3">
            {t.faqs.map((faq, index) => {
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
                      <span className={`material-symbols-outlined shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true">expand_more</span>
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

      <section className="relative overflow-hidden bg-[#091420] py-16 md:py-24" aria-labelledby="cta-title">
        <div className="absolute inset-0 opacity-45" aria-hidden="true">
          <img src="/corrupcao.png" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#091420] via-[#091420]/88 to-[#091420]/55" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 id="cta-title" className="text-3xl font-bold tracking-[-0.02em] text-white md:text-4xl">{t.ctaTitle}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90">{t.ctaDesc}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary !bg-emerald-500 hover:!bg-emerald-400">{t.report}</button>
              <button
                type="button"
                onClick={() => onNavigate('track-report')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {t.track}
              </button>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default LandingPage;