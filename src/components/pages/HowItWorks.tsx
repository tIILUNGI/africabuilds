import React from 'react';
import { type User, REPORT_TYPES, CATEGORIES, PROCESS_PIPELINE, STATUS_FLOW } from '../../utils/reportsStore';
import PublicPageShell from '../layout/PublicPageShell';

interface PageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const HowItWorks: React.FC<PageProps> = ({ onNavigate, user, onLogout }) => {
  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="how-it-works">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <div className="flex items-center gap-4">
            <img src="/R.png" alt="Logótipo do Canal de Ética" className="h-14 w-14 rounded-full object-cover ring-1 ring-slate-200" />
            <div>
              <p className="section-kicker">Guia</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary md:text-4xl">Como funciona</h1>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">Do registo ao acompanhamento, com proteção para todos.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-12 px-5 py-12 md:px-6 md:py-16">
        <section aria-labelledby="tipos-denuncia">
          <h2 id="tipos-denuncia" className="text-xl font-bold text-primary md:text-2xl">1. Escolha o tipo de denúncia</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {REPORT_TYPES.map((t) => (
              <div key={t.id} className="page-card p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
                  <span className="material-symbols-outlined" aria-hidden="true">{t.icon}</span>
                </div>
                <h3 className="font-semibold text-primary">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="o-que-denunciar">
          <h2 id="o-que-denunciar" className="text-xl font-bold text-primary md:text-2xl">2. O que pode denunciar</h2>
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Categorias de irregularidades que podem ser denunciadas</caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold md:px-6">Categoria</th>
                  <th scope="col" className="px-4 py-3 font-semibold md:px-6">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((c) => (
                  <tr key={c.id} className="border-t border-slate-200">
                    <td className="px-4 py-4 font-semibold text-primary md:px-6">{c.title}</td>
                    <td className="px-4 py-4 text-slate-600 md:px-6">{c.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="acompanhar-codigo">
          <h2 id="acompanhar-codigo" className="text-xl font-bold text-primary md:text-2xl">3. Acompanhe com o código</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-600">
            Após submeter, recebe um código no formato ANG-2026-004821. Com ele consulta o estado sem aceder a
            detalhes confidenciais da investigação.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Estados do processo">
            {STATUS_FLOW.map((s, i) => (
              <React.Fragment key={s}>
                <span className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white">{s}</span>
                {i < STATUS_FLOW.length - 1 && <span className="text-slate-400" aria-hidden="true">→</span>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="page-card p-6 md:p-8" aria-labelledby="protecao-falsas">
          <h2 id="protecao-falsas" className="text-xl font-bold text-primary md:text-2xl">4. Proteção contra falsas denúncias</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-600">
            Uma denúncia não é automaticamente considerada verdadeira. O processo interno segue:
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Etapas de tratamento">
            {PROCESS_PIPELINE.map((s, i) => (
              <React.Fragment key={s}>
                <span className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">{s}</span>
                {i < PROCESS_PIPELINE.length - 1 && <span className="text-slate-400" aria-hidden="true">→</span>}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-slate-600">
            Denúncias deliberadamente falsas podem ser tratadas como violação das regras. Assim o sistema protege
            o denunciante de boa-fé e a pessoa acusada injustamente.
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">
            Fazer denúncia
          </button>
          <button type="button" onClick={() => onNavigate('track-report')} className="btn-secondary">
            Acompanhar denúncia
          </button>
        </div>
      </div>
    </PublicPageShell>
  );
};

export default HowItWorks;
