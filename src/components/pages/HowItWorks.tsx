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
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="flex items-center gap-4">
            <img src="/R.png" alt="" className="h-14 w-14 rounded-full object-cover" />
            <div>
              <h1 className="text-3xl font-black text-primary">Como funciona</h1>
              <p className="mt-1 text-slate-500">Do registo ao acompanhamento, com protecção para todos.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-12 md:py-16">
        <section>
          <h2 className="text-xl font-black text-primary">1. Escolha o tipo de denúncia</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {REPORT_TYPES.map((t) => (
              <div key={t.id} className="page-card p-5">
                <h3 className="font-bold text-primary">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{t.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-black text-primary">2. O que pode denunciar</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-100">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-bold">Categoria</th>
                  <th className="px-4 py-3 font-bold">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((c) => (
                  <tr key={c.id} className="border-t border-slate-100 bg-white">
                    <td className="px-4 py-3 font-semibold text-primary">{c.title}</td>
                    <td className="px-4 py-3 text-slate-500">{c.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-black text-primary">3. Acompanhe com o código</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Após submeter, recebe um código no formato ANG-2026-004821. Com ele consulta o estado sem aceder a
            detalhes confidenciais da investigação.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {STATUS_FLOW.map((s, i) => (
              <React.Fragment key={s}>
                <span className="rounded-lg bg-primary px-3 py-2 text-sm font-bold text-white">{s}</span>
                {i < STATUS_FLOW.length - 1 && <span className="text-slate-300">→</span>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="page-card p-6 md:p-8">
          <h2 className="text-xl font-black text-primary">4. Protecção contra falsas denúncias</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Uma denúncia não é automaticamente considerada verdadeira. O processo interno segue:
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PROCESS_PIPELINE.map((s, i) => (
              <React.Fragment key={s}>
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-primary">{s}</span>
                {i < PROCESS_PIPELINE.length - 1 && <span className="text-slate-300">→</span>}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-500">
            Denúncias deliberadamente falsas podem ser tratadas como violação das regras. Assim o sistema protege
            o denunciante de boa-fé e a pessoa acusada injustamente.
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">
            Registar agora
          </button>
          <button type="button" onClick={() => onNavigate('track-report')} className="btn-secondary">
            Verificar protocolo
          </button>
        </div>
      </div>
    </PublicPageShell>
  );
};

export default HowItWorks;
