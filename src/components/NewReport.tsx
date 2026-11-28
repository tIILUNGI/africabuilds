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

  const needsIdentity = reportType === 'identified' || reportType === 'confidential';

  const canContinueStep1 =
    !!reportType &&
    (!needsIdentity || (reporterName.trim().length > 1 && reporterContact.trim().length > 3));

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
        <main className="flex flex-1 flex-col items-center justify-center p-6">
          <div className="page-card w-full max-w-xl p-8 text-center shadow-sm md:p-10 animate-in">
            <img src="/R.png" alt="Denúncia Anónima" className="mx-auto mb-6 h-28 w-28 rounded-full object-cover shadow-md" />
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

            <div className="mt-6 flex justify-center gap-2 text-[11px] font-medium text-slate-500">
              {['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'].map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span className={i === 0 ? 'text-accent-emerald font-semibold' : ''}>{s}</span>
                  {i < 3 && <span className="text-slate-300">→</span>}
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
    <div className="flex min-h-screen flex-col bg-background-light">
      <header className="glass-header">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 md:px-6">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-primary hover:bg-slate-100"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="hidden sm:inline">Cancelar</span>
          </button>
          <div className="flex items-center gap-2">
            <img src="/R.png" alt="" className="h-8 w-8 rounded-full object-cover" />
            <span className="text-sm font-bold text-primary">Nova denúncia</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-1.5 w-5 rounded-full transition-colors ${currentStep >= s ? 'bg-accent-emerald' : 'bg-slate-200'}`}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 md:px-6 md:py-10">
        <div className="page-card overflow-hidden shadow-sm md:flex min-h-[620px]">
          <aside className="hidden w-64 shrink-0 flex-col gap-6 bg-primary p-8 text-white md:flex">
            <img src="/R.png" alt="Canal de Ética" className="h-16 w-16 rounded-full object-cover ring-2 ring-white/20" />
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

          <div className="flex flex-1 flex-col p-6 md:p-10">
            <div className="flex-1 animate-in">
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">Como pretende denunciar?</h2>
                    <p className="mt-1 text-sm text-slate-500">Escolha o nível de identificação. Pode alterar apenas neste passo.</p>
                  </div>
                  <div className="grid gap-3">
                    {REPORT_TYPES.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setReportType(type.id)}
                        className={`flex items-start gap-4 rounded-xl border p-5 text-left transition ${
                          reportType === type.id
                            ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                            reportType === type.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <span className="material-symbols-outlined">{type.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">{type.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-500">{type.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {needsIdentity && (
                    <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                      <div className="space-y-1.5 sm:col-span-2 sm:col-auto">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Nome completo</label>
                        <input
                          type="text"
                          value={reporterName}
                          onChange={(e) => setReporterName(e.target.value)}
                          className="fluent-input"
                          placeholder="O seu nome"
                          required
                        />
                      </div>
                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Contacto (e-mail ou telefone)</label>
                        <input
                          type="text"
                          value={reporterContact}
                          onChange={(e) => setReporterContact(e.target.value)}
                          className="fluent-input"
                          placeholder="email@exemplo.com ou +244..."
                          required
                        />
                        {reportType === 'confidential' && (
                          <p className="text-xs text-slate-500">
                            Estes dados ficam protegidos e só são acessíveis à unidade de ética.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">O que pretende denunciar?</h2>
                    <p className="mt-1 text-sm text-slate-500">Seleccione a categoria que melhor descreve a situação.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex flex-col gap-3 rounded-xl border p-5 text-left transition ${
                          selectedCategory === cat.id
                            ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">{cat.title}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">{cat.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">Detalhes do relato</h2>
                    <p className="mt-1 text-sm text-slate-500">Descreva os factos com o máximo de precisão possível.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Título resumo</label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Uma frase que resume o caso"
                      className="fluent-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Relato completo</label>
                    <textarea
                      rows={8}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Factos, datas, locais e contextualização..."
                      className="fluent-input resize-none"
                    />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">Pessoas envolvidas</h2>
                    <p className="mt-1 text-sm text-slate-500">Opcional. Indique nomes, cargos ou departamentos, se souber.</p>
                  </div>
                  <textarea
                    rows={7}
                    value={involved}
                    onChange={(e) => setInvolved(e.target.value)}
                    placeholder="Ex.: Nome (cargo / área)..."
                    className="fluent-input resize-none"
                  />
                  <p className="text-xs text-slate-500">
                    A pessoa acusada também tem direito a um processo justo. A denúncia será verificada antes de qualquer conclusão.
                  </p>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">Evidências</h2>
                    <p className="mt-1 text-sm text-slate-500">Anexe documentos ou imagens (opcional, máx. 5MB).</p>
                  </div>
                  <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-primary hover:bg-white">
                    {evidence ? (
                      <div className="text-center">
                        <span className="material-symbols-outlined text-3xl text-primary">
                          {evidence.type === 'application/pdf' ? 'picture_as_pdf' : evidence.type.startsWith('image/') ? 'image' : 'insert_drive_file'}
                        </span>
                        <p className="mt-2 text-sm font-semibold text-slate-700">{evidence.name}</p>
                      </div>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-3xl text-slate-400">upload_file</span>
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

            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={currentStep === 1 ? onBack : () => setCurrentStep((s) => s - 1)}
                className="text-sm font-semibold text-slate-500 hover:text-primary"
              >
                {currentStep === 1 ? 'Anular' : 'Anterior'}
              </button>

              {currentStep < 5 ? (
                <button
                  type="button"
                  disabled={
                    (currentStep === 1 && !canContinueStep1) ||
                    (currentStep === 2 && !selectedCategory) ||
                    (currentStep === 3 && (!description || !details))
                  }
                  onClick={() => setCurrentStep((s) => s + 1)}
                  className="btn-primary disabled:opacity-40"
                >
                  Continuar
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              ) : (
                <button type="button" onClick={handleSubmit} className="btn-primary">
                  Submeter denúncia
                  <span className="material-symbols-outlined text-[18px]">send</span>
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
