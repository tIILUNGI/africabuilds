import React from 'react';
import { type User } from '../../utils/reportsStore';
import PublicPageShell from '../layout/PublicPageShell';

interface PageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const CodeOfEthics: React.FC<PageProps> = ({ onNavigate, user, onLogout }) => {
  const principles = [
    {
      title: 'Integridade',
      text: 'Agir com honestidade nas relações profissionais e organizacionais. Recusar e denunciar práticas corruptas.',
    },
    {
      title: 'Transparência',
      text: 'Promover abertura responsável de processos, sem comprometer investigações em curso ou a segurança de pessoas.',
    },
    {
      title: 'Imparcialidade',
      text: 'Tratar cada denúncia com objectividade, sem favorecimentos nem conflitos de interesse não declarados.',
    },
    {
      title: 'Confidencialidade',
      text: 'Proteger a identidade do denunciante e o sigilo das informações, nos limites da lei e do processo.',
    },
    {
      title: 'Não retaliação',
      text: 'É inadmissível qualquer represália contra quem denuncie de boa-fé.',
    },
    {
      title: 'Responsabilidade',
      text: 'Usar o canal com seriedade. Denúncias devem assentar em factos ou indícios razoáveis.',
    },
  ];

  const misconduct = [
    'Corrupção, suborno e desvio de fundos',
    'Fraude em contratos, concursos e aquisições',
    'Assédio moral ou sexual',
    'Discriminação por raça, género, religião, origem ou deficiência',
    'Abuso de poder ou autoridade',
    'Conflito de interesses não declarado',
    'Ameaças, coerção ou violência',
    'Fugas de informação ou manipulação de registos',
    'Práticas que ponham em risco a saúde, segurança ou o ambiente',
    'Outras violações legais ou éticas',
  ];

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="code-of-ethics">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <p className="section-kicker">Princípios</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary md:text-4xl">Código de Ética</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Princípios que orientam o uso deste canal e o comportamento esperado de denunciantes e gestores.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <article key={p.title} className="page-card p-6">
              <h2 className="text-base font-semibold text-primary">{p.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
            </article>
          ))}
        </div>

        <section className="page-card mt-8 p-6 md:p-8" aria-labelledby="condutas-denuncia">
          <h2 id="condutas-denuncia" className="text-xl font-bold text-primary">Condutas passíveis de denúncia</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {misconduct.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700">
                <span className="material-symbols-outlined mt-0.5 text-[20px] text-brand-green" aria-hidden="true">check_circle</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('new-report')} className="btn-primary">
            Fazer uma denúncia
          </button>
          <button type="button" onClick={() => onNavigate('privacy')} className="btn-secondary">
            Termos de Privacidade
          </button>
        </div>
      </div>
    </PublicPageShell>
  );
};

export default CodeOfEthics;
