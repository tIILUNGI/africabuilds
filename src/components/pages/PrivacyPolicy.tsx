import React from 'react';
import { type User } from '../../utils/reportsStore';
import PublicPageShell from '../layout/PublicPageShell';

interface PageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const PrivacyPolicy: React.FC<PageProps> = ({ onNavigate, user, onLogout }) => {
  const sections = [
    {
      title: '1. Finalidade',
      body: 'Os dados submetidos destinam-se à recepção, triagem, investigação e arquivo de denúncias de irregularidades, com protecção do denunciante.',
    },
    {
      title: '2. Anonimato',
      body: 'Pode denunciar sem se identificar. Se criar conta, o e-mail e o nome servem apenas para gerir as suas denúncias. A conta nunca é obrigatória para denunciar.',
    },
    {
      title: '3. Dados recolhidos',
      body: 'Podem ser tratados: descrição dos factos, categoria, nomes de envolvidos indicados por si, ficheiros de evidência, mensagens do protocolo e, se aplicável, dados de conta. O sistema não rastreia a origem digital do denunciante anónimo.',
    },
    {
      title: '4. Segurança',
      body: 'Adoptamos medidas técnicas e organizativas adequadas, incluindo controlo de acesso por perfil e armazenamento controlado.',
    },
    {
      title: '5. Conservação',
      body: 'Os registos são conservados pelo tempo necessário à investigação, obrigações legais e auditoria. A política de retenção pode ser definida pela entidade gestora.',
    },
    {
      title: '6. Acesso',
      body: 'Apenas pessoal autorizado da unidade de ética acede aos conteúdos. Não comercializamos dados. Partilhas com autoridades ocorrem apenas quando legalmente exigidas ou no âmbito da investigação.',
    },
    {
      title: '7. Direitos',
      body: 'Com identificação voluntária, pode pedir correcção dos dados da conta. Em denúncias anónimas, o acompanhamento faz-se via protocolo.',
    },
    {
      title: '8. Responsabilidade',
      body: 'O denunciante compromete-se a prestar informações de boa-fé. Factos falsos com intenção de prejudicar terceiros podem ter consequências legais.',
    },
  ];

  return (
    <PublicPageShell onNavigate={onNavigate} user={user} onLogout={onLogout} activePage="privacy">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <p className="section-kicker">Informação legal</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary md:text-4xl">Termos de Privacidade</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Como o Canal de Ética trata informações no âmbito de denúncias confidenciais. Actualização: Março de 2026.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 py-12 md:px-6 md:py-16">
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.title} className="border-b border-slate-200 pb-8 last:border-0 last:pb-0">
              <h2 className="text-lg font-semibold text-primary">{s.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 text-[15px] leading-relaxed text-slate-600">
          Ao utilizar o portal, declara ter lido estes termos. Consulte também o{' '}
          <button type="button" onClick={() => onNavigate('code-of-ethics')} className="font-semibold text-brand-green hover:underline">
            Código de Ética
          </button>
          .
        </div>
      </div>
    </PublicPageShell>
  );
};

export default PrivacyPolicy;
