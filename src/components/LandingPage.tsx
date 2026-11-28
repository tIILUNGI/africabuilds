import React, { useEffect, useState } from 'react';
import { type User, CATEGORIES, REPORT_TYPES, PROCESS_PIPELINE } from '../utils/reportsStore';
import PublicPageShell from './layout/PublicPageShell';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const slides = [
  {
    title: 'Um canal seguro para falar com confiança',
    text: 'Reporte irregularidades de forma identificada, confidencial ou anónima, com tratamento responsável e acompanhamento do processo.',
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

const steps = [
  {
    icon: 'edit_document',
    title: '1. Faça a denúncia',
    text: 'Escolha o tipo de denúncia, descreva o que aconteceu e envie as informações com clareza.',
  },
  {
    icon: 'lock',
    title: '2. Protegemos a sua identidade',
    text: 'Pode denunciar de forma identificada, confidencial ou anónima, conforme a sua situação.',
  },
  {
    icon: 'confirmation_number',
    title: '3. Receba um protocolo',
    text: 'No final, recebe um código para acompanhar o estado do processo com segurança.',
  },
  {
    icon: 'track_changes',
    title: '4. Acompanhe o processo',
    text: 'Consulte o andamento da denúncia sem expor detalhes confidenciais da investigação.',
  },
];

const trustPoints = [
  {
    icon: 'visibility_off',
    title: 'Anonimato e confidencialidade',
    text: 'Pode escolher denunciar sem se identificar. A identidade, quando fornecida, é tratada com proteção e acesso restrito.',
  },
  {
    icon: 'verified_user',
    title: 'Tratamento responsável',
    text: 'Cada denúncia é recebida, analisada e tratada com seriedade, respeitando as pessoas envolvidas.',
  },
  {
    icon: 'gavel',
    title: 'Processo justo',
    text: 'Uma denúncia não é automaticamente considerada verdadeira. Existe triagem, verificação e apuração antes de qualquer conclusão.',
  },
  {
    icon: 'shield_lock',
    title: 'Proteção de dados',
    text: 'As informações são usadas apenas para fins de análise e acompanhamento, com medidas de proteção e acesso controlado.',
  },
];

const faqs = [
  {
    q: 'Posso fazer uma denúncia sem me identificar?',
    a: 'Sim. Pode escolher a modalidade anónima. Nesse caso, o acompanhamento é feito através do código de protocolo.',
  },
  {
    q: 'Quem vai ver a minha denúncia?',
    a: 'A denúncia é encaminhada para tratamento pela unidade responsável. Apenas pessoas autorizadas devem ter acesso às informações necessárias.',
  },
  {
    q: 'Como acompanho a minha denúncia?',
    a: 'Após o envio, recebe um código de protocolo. Com esse código, pode consultar o estado do processo na área “Acompanhar denúncia”.',
  },
  {
    q: 'Uma denúncia significa que alguém será condenado?',
    a: 'Não. Toda denúncia passa por triagem e verificação. O objetivo é apurar factos com responsabilidade, protegendo todas as partes.',
  },
  {
    q: 'O que devo incluir na denúncia?',
    a: 'Descreva o que aconteceu, quando, onde, quem esteve envolvido (se souber) e, se possível, anexe evidências. Informações claras ajudam na análise.',
  },
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, user, onLogout }) => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="landing">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-white" aria-labelledby="hero-title">
        <div className="absolute inset-0">
          {slides.map((item, index) => (
            <img
              key={item.image}
              src={item.image}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === active ? 'opacity-35' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/75" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-6 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100">
              Canal institucional de denúncia
            </p>
            <h1 id="hero-title" className="mt-6 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              Um lugar seguro para denunciar irregularidades
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-100/90">
              {slide.text}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200/80">
              A sua denúncia pode ser feita com confidencialidade, sem depender da exposição pública e com acompanhamento por protocolo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary sm:min-w-[180px]">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit_document</span>
                Fazer denúncia
              </button>
              <button type="button" onClick={() => onNavigate('track-report')} className="btn-secondary sm:min-w-[180px] !border-white/30 !bg-white/10 !text-white hover:!bg-white/15">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">search</span>
                Acompanhar denúncia
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-emerald-300" aria-hidden="true">lock</span>Confidencial</span>
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-emerald-300" aria-hidden="true">visibility_off</span>Anónimo, se preferir</span>
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-emerald-300" aria-hidden="true">schedule</span>Acompanhamento por protocolo</span>
            </div>

            <div className="mt-8 flex gap-2" role="group" aria-label="Mensagens em destaque">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  aria-label={`Mostrar mensagem ${index + 1}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  className={`h-2.5 rounded-full transition-all ${index === active ? 'w-8 bg-emerald-400' : 'w-2.5 bg-white/35 hover:bg-white/55'}`}
                />
              ))}
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full border border-white/10" aria-hidden="true" />
              <div className="rounded-full bg-white/5 p-4 ring-1 ring-white/15">
                <img
                  src="/R.png"
                  alt="Logótipo do Canal de Ética"
                  className="h-72 w-72 rounded-full object-cover shadow-2xl md:h-80 md:w-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-white" aria-labelledby="como-funciona-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="section-kicker">Como funciona</p>
            <h2 id="como-funciona-title" className="section-title mt-4">Reportar é simples, seguro e acompanhado</h2>
            <p className="section-lead">Um processo claro, pensado para ser fácil de usar por qualquer pessoa, incluindo quem tem pouca experiência com tecnologia.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article key={step.title} className="page-card p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                  <span className="material-symbols-outlined text-[26px]" aria-hidden="true">{step.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* O que pode denunciar */}
      <section className="border-y border-slate-200 bg-background-light" aria-labelledby="categorias-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="section-kicker">O que pode denunciar</p>
            <h2 id="categorias-title" className="section-title mt-4">Situações que merecem ser reportadas</h2>
            <p className="section-lead">Se presenciou ou tem conhecimento de uma irregularidade, pode usar o canal para reportar de forma responsável.</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="page-card p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">{cat.icon}</span>
                </div>
                <h3 className="font-semibold text-primary">{cat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Confidencialidade e segurança */}
      <section className="bg-white" aria-labelledby="seguranca-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <p className="section-kicker">Confidencialidade e segurança</p>
              <h2 id="seguranca-title" className="section-title mt-4">A sua denúncia é tratada com cuidado e respeito</h2>
              <p className="section-lead">O canal foi pensado para dar segurança a quem denuncia e garantir um tratamento justo e responsável para todas as pessoas envolvidas.</p>

              <div className="mt-8 rounded-xl border border-emerald-100 bg-emerald-50/60 p-5">
                <h3 className="text-base font-semibold text-primary">Modalidades de denúncia</h3>
                <ul className="mt-4 space-y-3">
                  {REPORT_TYPES.map((type) => (
                    <li key={type.id} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                      <span className="material-symbols-outlined mt-0.5 text-[20px] text-brand-green" aria-hidden="true">{type.icon}</span>
                      <div>
                        <span className="font-semibold text-primary">{type.title}:</span> {type.description}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <article key={point.title} className="page-card p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                    <span className="material-symbols-outlined" aria-hidden="true">{point.icon}</span>
                  </div>
                  <h3 className="font-semibold text-primary">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 page-card p-6 md:p-8">
            <h3 className="text-lg font-semibold text-primary">Tratamento responsável da denúncia</h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-slate-600">
              Uma denúncia não é automaticamente considerada verdadeira. O processo segue etapas de análise para proteger o denunciante de boa-fé e também quem é acusado injustamente.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Etapas do tratamento">
              {PROCESS_PIPELINE.map((step, i) => (
                <React.Fragment key={step}>
                  <span className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">{step}</span>
                  {i < PROCESS_PIPELINE.length - 1 && <span className="text-slate-400" aria-hidden="true">→</span>}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">Denúncias deliberadamente falsas podem ser tratadas como violação das regras do canal.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-slate-200 bg-background-light" aria-labelledby="faq-title">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="section-kicker">Perguntas frequentes</p>
            <h2 id="faq-title" className="section-title mt-4">Respostas claras antes de fazer a sua denúncia</h2>
            <p className="section-lead">Informação simples para ajudar a tomar uma decisão com confiança.</p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              const contentId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={faq.q} className="page-card overflow-hidden">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
                      aria-expanded={open}
                      aria-controls={contentId}
                      onClick={() => setOpenFaq(open ? null : index)}
                    >
                      <span className="text-[15px] font-semibold text-primary md:text-base">{faq.q}</span>
                      <span className={`material-symbols-outlined shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                  </h3>
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!open}
                    className="px-5 pb-5 md:px-6"
                  >
                    <p className="max-w-3xl text-[15px] leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contactos / Apoio */}
      <section className="bg-white" aria-labelledby="apoio-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="section-kicker">Contactos e apoio</p>
              <h2 id="apoio-title" className="section-title mt-4">Precisa de ajuda antes de denunciar?</h2>
              <p className="section-lead">Se tiver dúvidas sobre o processo, pode consultar as informações disponíveis ou contactar o canal de apoio institucional.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">Fazer denúncia</button>
                <button type="button" onClick={() => onNavigate('how-it-works')} className="btn-secondary">Ver como funciona</button>
              </div>
            </div>

            <div className="page-card p-6 md:p-8">
              <h3 className="text-lg font-semibold text-primary">Canais de apoio</h3>
              <ul className="mt-5 space-y-4 text-[15px] text-slate-600">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">mail</span>
                  <div><p className="font-medium text-primary">E-mail</p><p>etica@organizacao.ao</p></div>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">call</span>
                  <div><p className="font-medium text-primary">Telefone</p><p>+244 900 000 000</p></div>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">schedule</span>
                  <div><p className="font-medium text-primary">Horário de atendimento</p><p>Segunda a sexta-feira, 08:00–17:00</p></div>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">location_on</span>
                  <div><p className="font-medium text-primary">Localização</p><p>Luanda, Angola</p></div>
                </li>
              </ul>
              <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                Em situações de emergência ou perigo imediato, contacte os serviços competentes da sua localidade.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default LandingPage;
