import React, { useState } from 'react';
import { type User, CATEGORIES, REPORT_TYPES, PROCESS_PIPELINE } from '../utils/reportsStore';
import PublicPageShell from './layout/PublicPageShell';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const steps = [
  {
    icon: 'edit_document',
    title: 'Registe a denúncia',
    text: 'Descreva os factos com clareza, de forma guiada e segura.',
  },
  {
    icon: 'shield_lock',
    title: 'Escolha o nível de proteção',
    text: 'Identificada, confidencial ou anónima — conforme a sua necessidade.',
  },
  {
    icon: 'confirmation_number',
    title: 'Receba o protocolo',
    text: 'Guarde o código para acompanhar o processo com privacidade.',
  },
  {
    icon: 'monitoring',
    title: 'Acompanhe com transparência',
    text: 'Consulte o estado sem exposição de detalhes confidenciais.',
  },
];

const trustCards = [
  {
    icon: 'lock',
    title: 'Confidencialidade',
    text: 'Informações tratadas com acesso restrito e responsabilidade institucional.',
  },
  {
    icon: 'visibility_off',
    title: 'Anonimato opcional',
    text: 'Pode denunciar sem se identificar e continuar a acompanhar por protocolo.',
  },
  {
    icon: 'balance',
    title: 'Processo justo',
    text: 'Toda denúncia passa por triagem e verificação antes de qualquer conclusão.',
  },
];

const faqs = [
  {
    q: 'Posso fazer uma denúncia sem me identificar?',
    a: 'Sim. Pode escolher a modalidade anónima. O acompanhamento é feito através do código de protocolo.',
  },
  {
    q: 'Como acompanho a minha denúncia?',
    a: 'Após o envio, recebe um protocolo. Use-o na área “Acompanhar denúncia” para consultar o estado do processo.',
  },
  {
    q: 'Quem tem acesso à informação?',
    a: 'Apenas pessoas autorizadas, no âmbito do tratamento da denúncia e com dever de confidencialidade.',
  },
  {
    q: 'Uma denúncia é automaticamente considerada verdadeira?',
    a: 'Não. Cada denúncia é analisada com imparcialidade, passando por triagem, verificação e apuração.',
  },
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, user, onLogout }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="landing">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-white to-slate-50" aria-labelledby="hero-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-slate-200/60 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="reveal-up">
            <p className="section-kicker">Canal institucional de denúncia</p>
            <h1 id="hero-title" className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-[3.5rem]">
              Integridade, confidencialidade e confiança num só canal.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              Uma plataforma corporativa para reportar irregularidades com segurança, anonimato opcional e acompanhamento por protocolo — sem ruído, sem exposição desnecessária.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary sm:min-w-[190px]">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit_document</span>
                Fazer denúncia
              </button>
              <button type="button" onClick={() => onNavigate('track-report')} className="btn-secondary sm:min-w-[190px]">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">search</span>
                Acompanhar denúncia
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-green" aria-hidden="true">verified_user</span>Tratamento responsável</span>
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-green" aria-hidden="true">lock</span>Confidencial por padrão</span>
              <span className="inline-flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-green" aria-hidden="true">schedule</span>Acompanhamento por protocolo</span>
            </div>
          </div>

          <div className="reveal-up reveal-delay-2">
            <div className="page-card relative overflow-hidden p-6 md:p-8">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-brand-green to-emerald-400" aria-hidden="true" />
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-primary ring-1 ring-slate-200">
                  <img src="/R.png" alt="Logótipo do Canal de Ética" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-green">Canal de Ética</p>
                  <p className="text-lg font-bold text-primary">Denúncia segura e profissional</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {trustCards.map((card) => (
                  <div key={card.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-soft">
                    <span className="material-symbols-outlined text-brand-green" aria-hidden="true">{card.icon}</span>
                    <p className="mt-2 text-sm font-semibold text-primary">{card.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Fluxo de tratamento</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  {['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'].map((s, i, arr) => (
                    <React.Fragment key={s}>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1.5 font-medium text-slate-700">{s}</span>
                      {i < arr.length - 1 && <span className="text-slate-400" aria-hidden="true">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-white" aria-labelledby="como-funciona-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="max-w-2xl reveal-up">
            <p className="section-kicker">Como funciona</p>
            <h2 id="como-funciona-title" className="section-title mt-4">Um processo simples, claro e seguro</h2>
            <p className="section-lead">Quatro passos essenciais para reportar e acompanhar uma denúncia com confiança.</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <article key={step.title} className={`page-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-card reveal-up reveal-delay-${Math.min(idx + 1, 4)}`}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                  <span className="material-symbols-outlined text-[26px]" aria-hidden="true">{step.icon}</span>
                </div>
                <h3 className="text-base font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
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
            <h2 id="categorias-title" className="section-title mt-4">Categorias principais</h2>
            <p className="section-lead">Selecione a categoria que melhor descreve a situação. O objetivo é facilitar o relato com clareza e objetividade.</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="page-card p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-card">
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

      {/* Confidencialidade e processo */}
      <section className="bg-white" aria-labelledby="seguranca-title">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:px-6 md:py-20 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="section-kicker">Confidencialidade e segurança</p>
            <h2 id="seguranca-title" className="section-title mt-4">Proteção para quem denuncia e responsabilidade no tratamento</h2>
            <p className="section-lead">O canal garante um ambiente seguro para reportar e um processo responsável para analisar cada caso.</p>

            <div className="mt-8 space-y-3">
              {REPORT_TYPES.map((type) => (
                <div key={type.id} className="page-card flex gap-4 p-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{type.icon}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">{type.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{type.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="page-card p-6 md:p-8">
            <h3 className="text-lg font-semibold text-primary">Tratamento responsável</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
              Uma denúncia não é automaticamente considerada verdadeira. Existe um processo de análise para proteger todas as partes.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Etapas do tratamento">
              {PROCESS_PIPELINE.map((step, i) => (
                <React.Fragment key={step}>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">{step}</span>
                  {i < PROCESS_PIPELINE.length - 1 && <span className="text-slate-400" aria-hidden="true">→</span>}
                </React.Fragment>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-emerald-50/70 p-4 text-sm leading-relaxed text-slate-700">
              <span className="font-semibold text-primary">Nota:</span> denúncias deliberadamente falsas podem ser tratadas como violação das regras do canal.
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">Fazer denúncia</button>
              <button type="button" onClick={() => onNavigate('how-it-works')} className="btn-secondary">Ver detalhes</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-slate-200 bg-background-light" aria-labelledby="faq-title">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="section-kicker">Perguntas frequentes</p>
            <h2 id="faq-title" className="section-title mt-4">Respostas rápidas, sem ruído</h2>
            <p className="section-lead">Informação essencial para agir com confiança.</p>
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
                      <span className={`material-symbols-outlined shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                  </h3>
                  <div id={contentId} role="region" aria-labelledby={buttonId} hidden={!open} className="px-5 pb-5 md:px-6">
                    <p className="max-w-3xl text-[15px] leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contactos */}
      <section className="bg-white" aria-labelledby="apoio-title">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="page-card p-6 md:p-8">
              <p className="section-kicker">Contactos e apoio</p>
              <h2 id="apoio-title" className="section-title mt-4">Apoio institucional</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Se precisar de esclarecimentos antes de denunciar, utilize os canais oficiais de apoio.</p>
              <div className="mt-6 space-y-4 text-[15px] text-slate-600">
                <div className="flex gap-3"><span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">mail</span><div><p className="font-medium text-primary">E-mail</p><p>etica@organizacao.ao</p></div></div>
                <div className="flex gap-3"><span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">call</span><div><p className="font-medium text-primary">Telefone</p><p>+244 900 000 000</p></div></div>
                <div className="flex gap-3"><span className="material-symbols-outlined mt-0.5 text-brand-green" aria-hidden="true">schedule</span><div><p className="font-medium text-primary">Horário</p><p>Segunda a sexta-feira, 08:00–17:00</p></div></div>
              </div>
            </div>

            <div className="page-card flex flex-col justify-center p-6 md:p-8 bg-slate-50/60">
              <h3 className="text-xl font-semibold text-primary">Pronto para agir com responsabilidade?</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Faça a denúncia de forma segura ou acompanhe um protocolo já registado.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">Fazer denúncia</button>
                <button type="button" onClick={() => onNavigate('track-report')} className="btn-secondary">Acompanhar denúncia</button>
              </div>
              <p className="mt-6 text-sm text-slate-500">Em situação de emergência ou perigo imediato, contacte os serviços competentes da sua localidade.</p>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default LandingPage;
