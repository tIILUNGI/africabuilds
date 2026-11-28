import React, { useState } from 'react';
import {
  type Report,
  type ReportType,
  reportsStore,
  CATEGORIES,
  STEPS,
  REPORT_TYPES,
} from '../utils/reportsStore';

interface EvidenceFile {
  data: string;
  name: string;
  type: string;
}

const NewReport: React.FC<{ onBack: () => void; userId?: string }> = ({ onBack, userId }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [reportType, setReportType] = useState<ReportType | ''>('');
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');
  const [involved, setInvolved] = useState('');
  const [details, setDetails] = useState('');
  const [evidence, setEvidence] = useState<EvidenceFile | null>(null);
  const [submittedReport, setSubmittedReport] = useState<Report | null>(null);
  const [step1Error, setStep1Error] = useState('');

  const needsIdentity = reportType === 'identified' || reportType === 'confidential';

  const canContinueStep1 =
    !!reportType &&
    (!needsIdentity || (reporterName.trim().length > 1 && reporterContact.trim().length > 3));

  const handleContinue = () => {
    if (currentStep === 1) {
      if (!reportType) {
        setStep1Error('Seleccione um tipo de denúncia para continuar.');
        return;
      }
      if (needsIdentity && !canContinueStep1) {
        setStep1Error('Preencha o nome e o contacto para continuar com este tipo de denúncia.');
        return;
      }
      setStep1Error('');
    }
    setCurrentStep((s) => s + 1);
  };

  const handleSubmit = () => {
    if (!reportType) return;
    const protocol = reportsStore.generateProtocol();
    const now = new Date().toISOString();

    const newReport: Report = {
      id: crypto.randomUUID(),
      protocol,
      category: CATEGORIES.find((c) => c.id === selectedCategory)?.title || selectedCategory,
      description,
      details,
      involved,
      evidence: evidence?.data || '',
      evidenceName: evidence?.name || '',
      evidenceType: evidence?.type || '',
      status: 'Recebida',
      reportType,
      reporterName: needsIdentity ? reporterName.trim() : undefined,
      reporterContact: needsIdentity ? reporterContact.trim() : undefined,
      createdAt: now,
      lastUpdate: now,
      messages: [],
      userId: reportType === 'anonymous' ? undefined : userId,
    };

    reportsStore.saveReport(newReport);
    setSubmittedReport(newReport);
    setCurrentStep(6);
  };

  if (currentStep === 6 && submittedReport) {
    return (
      <div className="flex min-h-screen flex-col bg-background-light">
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:p-6">
          <div className="page-card w-full max-w-xl p-6 text-center shadow-sm sm:p-8 md:p-10 animate-in">
            <img src="/R.png" alt="Canal de Ética" className="mx-auto mb-6 h-24 w-24 rounded-full object-cover shadow-md sm:h-28 sm:w-28" />
            <h2 className="text-2xl font-bold text-primary">Denúncia registada</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Guarde o código abaixo. Com ele pode acompanhar o estado do processo sem ver detalhes confidenciais da investigação.
            </p>

            <div className="mt-8 rounded-xl border border-dashed border-primary/25 bg-slate-50 px-6 py-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Código da denúncia</p>
              <p className="mt-3 font-mono text-2xl font-bold tracking-tight text-primary md:text-3xl">
                {submittedReport.protocol}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-500">
              {['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'].map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span className={i === 0 ? 'text-accent-emerald font-semibold' : ''}>{s}</span>
                  {i < 3 && <span className="text-slate-300" aria-hidden="true">→</span>}
                </span>
              ))}
            </div>

            <button type="button" onClick={onBack} className="btn-primary mt-8 w-full">
              Voltar ao início
            </button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400">
              <span className="material-symbols-outlined text-sm">lock</span>
              Por segurança, o código não é enviado por e-mail.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background-light">
      <header className="glass-header z-20 shrink-0">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-5 md:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-primary transition hover:bg-slate-100"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span className="hidden sm:inline">Cancelar</span>
            <span className="sr-only sm:hidden">Cancelar denúncia</span>
          </button>
          <div className="flex min-w-0 items-center gap-2">
            <img src="/R.png" alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
            <span className="truncate text-sm font-bold text-primary">Nova denúncia</span>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="text-[11px] font-semibold tabular-nums text-slate-500">
              Passo {currentStep} de 5
            </span>
            <div
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={5}
              aria-valuenow={currentStep}
              aria-label="Progresso do formulário"
              className="h-1 w-16 overflow-hidden rounded-full bg-slate-200 sm:w-24"
            >
              <div
                className="h-full rounded-full bg-accent-emerald transition-all duration-300"
                style={{ width: `${(currentStep / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl min-h-0 flex-1 px-3 py-3 sm:px-5 sm:py-4 md:px-6 md:py-6">
        <div className="page-card flex min-h-0 w-full flex-1 flex-col overflow-hidden shadow-sm md:flex-row">
          <aside className="hidden w-60 shrink-0 flex-col gap-5 bg-primary p-6 text-white md:flex">
            <img src="/R.png" alt="Canal de Ética" className="h-14 w-14 rounded-full object-cover ring-2 ring-white/20" />
            {STEPS.map((s) => (
              <div
                key={s.id}
                className={`flex items-center gap-3 transition-opacity ${currentStep === s.id ? 'opacity-100' : 'opacity-40'}`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    currentStep >= s.id ? 'bg-accent-emerald' : 'bg-white/10'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">Passo {s.id}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide">{s.label}</p>
                </div>
              </div>
            ))}
            <p className="mt-auto border-t border-white/10 pt-6 text-[11px] leading-relaxed text-white/45">
              Uma denúncia não é automaticamente considerada verdadeira. Segue triagem e verificação.
            </p>
          </aside>

          <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5 md:p-8">
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">Como pretende denunciar?</h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">Escolha o tipo de denúncia. Cada opção tem o seu próprio fluxo.</p>
                  </div>
                  <div className="grid gap-2.5">
                    {REPORT_TYPES.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        aria-pressed={reportType === type.id}
                        onClick={() => {
                          setReportType(type.id);
                          setStep1Error('');
                          if (type.id === 'anonymous') {
                            setReporterName('');
                            setReporterContact('');
                          }
                        }}
                        className={`flex items-start gap-3 rounded-lg border p-3 text-left transition sm:p-4 ${
                          reportType === type.id
                            ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            reportType === type.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{type.icon}</span>
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-slate-800">{type.title}</h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{type.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {reportType === 'anonymous' && (
                    <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-xs leading-relaxed text-emerald-900">
                      Não será solicitada identificação. O acompanhamento será feito apenas com o código de protocolo.
                    </div>
                  )}

                  {needsIdentity && (
                    <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4">
                      <p className="text-xs leading-relaxed text-slate-600">
                        {reportType === 'identified'
                          ? 'A sua identidade ficará associada ao processo.'
                          : 'A sua identidade será conhecida apenas pela unidade de ética e tratada com confidencialidade.'}
                      </p>
                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="space-y-1">
                          <label htmlFor="reporter-name" className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">Nome completo</label>
                          <input
                            id="reporter-name"
                            type="text"
                            value={reporterName}
                            onChange={(e) => {
                              setReporterName(e.target.value);
                              if (step1Error) setStep1Error('');
                            }}
                            className="fluent-input !py-2.5"
                            placeholder="O seu nome"
                            autoComplete="name"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="reporter-contact" className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">Contacto (e-mail ou telefone)</label>
                          <input
                            id="reporter-contact"
                            type="text"
                            value={reporterContact}
                            onChange={(e) => {
                              setReporterContact(e.target.value);
                              if (step1Error) setStep1Error('');
                            }}
                            className="fluent-input !py-2.5"
                            placeholder="email@exemplo.com ou +244..."
                            autoComplete="email"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step1Error && (
                    <p className="text-sm font-medium text-rose-600" role="alert">{step1Error}</p>
                  )}
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">O que pretende denunciar?</h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">Seleccione a categoria que melhor descreve a situação.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={selectedCategory === cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-left transition sm:gap-3 sm:p-3 ${
                          selectedCategory === cat.id
                            ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md sm:h-9 sm:w-9 ${
                            selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px] sm:text-[20px]" aria-hidden="true">{cat.icon}</span>
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[13px] font-bold leading-tight text-slate-800 sm:text-sm">{cat.title}</h4>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-xs">{cat.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">Detalhes do relato</h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">Descreva os factos com o máximo de precisão possível.</p>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="report-title" className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">Título resumo</label>
                    <input
                      id="report-title"
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Uma frase que resume o caso"
                      className="fluent-input !py-2.5"
                    />
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col space-y-1">
                    <label htmlFor="report-details" className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">Relato completo</label>
                    <textarea
                      id="report-details"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Factos, datas, locais e contextualização..."
                      className="fluent-input min-h-[120px] flex-1 resize-none !py-2.5 sm:min-h-[140px]"
                    />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">Pessoas envolvidas</h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">Opcional. Indique nomes, cargos ou departamentos, se souber.</p>
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col space-y-1">
                    <label htmlFor="report-involved" className="sr-only">Pessoas envolvidas</label>
                    <textarea
                      id="report-involved"
                      value={involved}
                      onChange={(e) => setInvolved(e.target.value)}
                      placeholder="Ex.: Nome (cargo / área)..."
                      className="fluent-input min-h-[140px] flex-1 resize-none !py-2.5 sm:min-h-[180px]"
                    />
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                    A pessoa acusada também tem direito a um processo justo. A denúncia será verificada antes de qualquer conclusão.
                  </p>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">Evidências</h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">Anexe documentos ou imagens (opcional, máx. 5MB).</p>
                  </div>
                  <label className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 text-center transition hover:border-primary hover:bg-white sm:h-40">
                    {evidence ? (
                      <div className="text-center">
                        <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">
                          {evidence.type === 'application/pdf' ? 'picture_as_pdf' : evidence.type.startsWith('image/') ? 'image' : 'insert_drive_file'}
                        </span>
                        <p className="mt-2 max-w-full break-all text-sm font-semibold text-slate-700">{evidence.name}</p>
                      </div>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-3xl text-slate-400" aria-hidden="true">upload_file</span>
                        <p className="mt-2 text-sm font-semibold text-slate-700">Carregar ficheiro</p>
                        <p className="mt-1 text-[11px] text-slate-400">PDF, PNG, JPG, DOC</p>
                      </>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        if (file.size > 5 * 1024 * 1024) {
                          alert('O ficheiro não pode exceder 5MB');
                          return;
                        }
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setEvidence({
                            data: reader.result as string,
                            name: file.name,
                            type: file.type || 'application/octet-stream',
                          });
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  {evidence && (
                    <button
                      type="button"
                      onClick={() => setEvidence(null)}
                      className="text-sm font-semibold text-rose-600 hover:underline"
                    >
                      Remover ficheiro
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-col-reverse gap-2 border-t border-slate-100 pt-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
              <button
                type="button"
                onClick={currentStep === 1 ? onBack : () => setCurrentStep((s) => s - 1)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-2 text-sm font-semibold text-slate-500 transition hover:text-primary sm:justify-start"
              >
                {currentStep === 1 ? 'Anular' : 'Anterior'}
              </button>

              {currentStep < 5 ? (
                <button
                  type="button"
                  disabled={
                    (currentStep === 2 && !selectedCategory) ||
                    (currentStep === 3 && (!description || !details))
                  }
                  onClick={handleContinue}
                  className="btn-primary w-full disabled:opacity-40 sm:w-auto"
                >
                  Continuar
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </button>
              ) : (
                <button type="button" onClick={handleSubmit} className="btn-primary w-full sm:w-auto">
                  Submeter denúncia
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">send</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NewReport;
