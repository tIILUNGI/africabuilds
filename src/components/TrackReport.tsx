import React, { useState } from 'react';
import { type Report, type Message, type User, reportsStore } from '../utils/reportsStore';

interface TrackReportProps {
  onBack: () => void;
  user?: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const statusSteps = ['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'] as const;

const TrackReport: React.FC<TrackReportProps> = ({ onBack, user, onNavigate, onLogout }) => {
  const [protocol, setProtocol] = useState('');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [userReports, setUserReports] = useState<Report[]>(user ? reportsStore.getReportsByUserId(user.id) : []);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'denuncias' | 'perfil' | 'search'>(user ? 'denuncias' : 'search');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.fullName || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = protocol.trim().toUpperCase();
    if (!cleaned) {
      setSearchError('Introduza o número do protocolo.');
      return;
    }
    setIsSearching(true);
    setSearchError('');
    setTimeout(() => {
      const found = reportsStore.getReportByProtocol(cleaned);
      if (found) {
        setSelectedReport(found);
        setSearchError('');
      } else {
        setSearchError('Protocolo não encontrado. Confirme o código e tente novamente.');
        setSelectedReport(null);
      }
      setIsSearching(false);
    }, 450);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedReport) return;
    const msg: Message = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    reportsStore.addMessage(selectedReport.protocol, msg);
    setSelectedReport({
      ...selectedReport,
      messages: [...selectedReport.messages, msg],
      lastUpdate: new Date().toISOString(),
    });
    setNewMessage('');
    if (user) setUserReports(reportsStore.getReportsByUserId(user.id));
  };

  const handleSaveProfile = () => {
    if (!user) return;
    reportsStore.updateUser(user.id, { fullName: editName, email: editEmail });
    setIsEditingProfile(false);
    window.location.reload();
  };

  const statusIndex = (status: string) => statusSteps.indexOf(status as (typeof statusSteps)[number]);

  return (
    <div className="flex h-screen overflow-hidden bg-background-light text-slate-700">
      {user && (
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-60 border-r border-fluent-border bg-white transition-transform duration-300 md:relative md:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="border-b border-fluent-border px-5 py-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ms-blue text-white">
                  <span className="material-symbols-outlined text-[18px]">shield</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">Canal de Ética</p>
                  <p className="text-[11px] text-slate-400">Área privada</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 space-y-0.5 p-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('denuncias');
                  setSelectedReport(null);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  activeTab === 'denuncias' ? 'bg-fluent-gray font-semibold text-primary' : 'text-slate-600 hover:bg-fluent-gray'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">assignment</span>
                Minhas denúncias
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('perfil');
                  setSelectedReport(null);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  activeTab === 'perfil' ? 'bg-fluent-gray font-semibold text-primary' : 'text-slate-600 hover:bg-fluent-gray'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">person</span>
                Perfil
              </button>
              <button
                type="button"
                onClick={() => onNavigate('new-report')}
                className="btn-primary mt-4 w-full"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                Nova denúncia
              </button>
            </nav>

            <div className="space-y-0.5 border-t border-fluent-border p-3">
              <button
                type="button"
                onClick={onBack}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-fluent-gray"
              >
                <span className="material-symbols-outlined text-[18px]">home</span>
                Início
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                Sair
              </button>
            </div>
          </div>
        </aside>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center justify-between border-b border-fluent-border bg-white px-5 md:px-6">
          <div className="flex items-center gap-3">
            {!user && (
              <button
                type="button"
                onClick={onBack}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-primary hover:bg-fluent-gray"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
            )}
            {user && (
              <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
                <span className="material-symbols-outlined text-primary">menu</span>
              </button>
            )}
            <div>
              <h2 className="text-base font-semibold text-primary">
                {activeTab === 'denuncias'
                  ? 'Minhas denúncias'
                  : activeTab === 'perfil'
                    ? 'Perfil'
                    : 'Verificar protocolo'}
              </h2>
            </div>
          </div>
          {user && (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-600 sm:inline">{user.fullName}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ms-blue text-xs font-semibold text-white">
                {user.fullName.charAt(0)}
              </div>
            </div>
          )}
        </header>

        <main className="flex-1 overflow-y-auto p-5 custom-scrollbar md:p-8">
          <div className="mx-auto w-full max-w-4xl animate-in">
            {/* Protocol search */}
            {activeTab === 'search' && !selectedReport && (
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="page-card p-6 md:p-8">
                  <div className="mb-6 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-fluent-gray text-ms-blue">
                      <span className="material-symbols-outlined">manage_search</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary">Consultar o estado da denúncia</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Introduza o protocolo que recebeu após a submissão. O formato é ANG-AAAA-XXXXXX.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSearch} className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600">Número do protocolo</label>
                      <input
                        type="text"
                        value={protocol}
                        onChange={(e) => {
                          setProtocol(e.target.value.toUpperCase());
                          setSearchError('');
                        }}
                        placeholder="ANG-2026-004821"
                        className="fluent-input font-mono text-base tracking-wide"
                        autoFocus
                        required
                      />
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        Use letras maiúsculas. Não partilhe este código com terceiros.
                      </p>
                    </div>

                    {searchError && (
                      <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700">
                        <span className="material-symbols-outlined text-[18px]">error</span>
                        <span>{searchError}</span>
                      </div>
                    )}

                    <button type="submit" disabled={isSearching} className="btn-primary w-full !py-3">
                      {isSearching ? (
                        <>
                          <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                          A verificar...
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-[18px]">search</span>
                          Verificar protocolo
                        </>
                      )}
                    </button>
                  </form>

                  <div className="mt-6 border-t border-fluent-border pt-5">
                    <p className="text-xs font-semibold text-slate-500">Não tem protocolo?</p>
                    <button
                      type="button"
                      onClick={() => onNavigate('new-report')}
                      className="mt-2 text-sm font-semibold text-ms-blue hover:underline"
                    >
                      Registar uma nova denúncia
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="page-card p-5">
                    <h4 className="text-sm font-semibold text-primary">Como encontrar o protocolo</h4>
                    <ol className="mt-3 space-y-2.5 text-sm text-slate-600">
                      <li className="flex gap-2">
                        <span className="font-semibold text-ms-blue">1.</span>
                        Após submeter a denúncia, o código aparece no ecrã de confirmação.
                      </li>
                      <li className="flex gap-2">
                        <span className="font-semibold text-ms-blue">2.</span>
                        Guarde-o num local seguro. Não é enviado por e-mail.
                      </li>
                      <li className="flex gap-2">
                        <span className="font-semibold text-ms-blue">3.</span>
                        Volte a esta página sempre que quiser consultar o andamento.
                      </li>
                    </ol>
                  </div>
                  <div className="page-card p-5">
                    <h4 className="text-sm font-semibold text-primary">Estados possíveis</h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        Recebida: registada, aguarda triagem
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-sky-500" />
                        Em Análise: verificação preliminar
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-indigo-500" />
                        Em Investigação: apuramento de factos
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-600" />
                        Concluída: processo encerrado
                      </li>
                    </ul>
                  </div>
                  <div className="page-card bg-fluent-gray p-5">
                    <div className="flex gap-2 text-sm text-slate-600">
                      <span className="material-symbols-outlined text-[18px] text-ms-blue">lock</span>
                      <p>
                        A consulta por protocolo não exige login e não revela a sua identidade.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* User reports list */}
            {activeTab === 'denuncias' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{userReports.length} denúncia(s) registada(s)</p>
                </div>
                {userReports.length > 0 ? (
                  <div className="space-y-2">
                    {userReports.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedReport(r)}
                        className="page-card flex w-full items-center justify-between gap-4 p-4 text-left transition hover:border-ms-blue/40"
                      >
                        <div>
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="rounded bg-fluent-gray px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                              {r.protocol}
                            </span>
                            <span
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                                r.status === 'Recebida'
                                  ? 'bg-amber-50 text-amber-700'
                                  : r.status === 'Em Análise'
                                    ? 'bg-sky-50 text-sky-700'
                                    : r.status === 'Em Investigação'
                                      ? 'bg-indigo-50 text-indigo-700'
                                      : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {r.status}
                            </span>
                          </div>
                          <p className="font-semibold text-primary">{r.description}</p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {new Date(r.createdAt).toLocaleDateString('pt-PT')} · {r.category}
                          </p>
                        </div>
                        <span className="material-symbols-outlined text-slate-300">chevron_right</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="page-card flex flex-col items-center py-16 text-center">
                    <span className="material-symbols-outlined mb-3 text-4xl text-slate-300">edit_square</span>
                    <p className="font-semibold text-slate-500">Ainda não tem denúncias</p>
                    <button
                      type="button"
                      onClick={() => onNavigate('new-report')}
                      className="mt-4 text-sm font-semibold text-ms-blue hover:underline"
                    >
                      Registar agora
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Profile */}
            {activeTab === 'perfil' && user && (
              <div className="page-card max-w-xl p-6 md:p-8">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ms-blue text-xl font-semibold text-white">
                    {user.fullName.charAt(0)}
                  </div>
                  {!isEditingProfile ? (
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{user.fullName}</h3>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                  ) : (
                    <div className="flex-1 space-y-3">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="fluent-input"
                        placeholder="Nome"
                      />
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="fluent-input"
                        placeholder="E-mail"
                      />
                    </div>
                  )}
                </div>
                <div className="mb-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-fluent-gray p-4 text-center">
                    <p className="text-2xl font-semibold text-primary">{userReports.length}</p>
                    <p className="text-xs text-slate-500">Denúncias</p>
                  </div>
                  <div className="rounded-lg bg-fluent-gray p-4 text-center">
                    <p className="text-2xl font-semibold text-emerald-700">
                      {userReports.filter((r) => r.status === 'Concluída').length}
                    </p>
                    <p className="text-xs text-slate-500">Concluídas</p>
                  </div>
                </div>
                {!isEditingProfile ? (
                  <button type="button" onClick={() => setIsEditingProfile(true)} className="btn-primary">
                    Editar perfil
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button type="button" onClick={handleSaveProfile} className="btn-primary">
                      Guardar
                    </button>
                    <button type="button" onClick={() => setIsEditingProfile(false)} className="btn-secondary">
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Detail modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:flex-row">
            <div className="custom-scrollbar flex-1 overflow-y-auto border-b border-fluent-border p-6 md:border-b-0 md:border-r md:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-fluent-gray px-2 py-0.5 font-mono text-xs font-semibold">
                      {selectedReport.protocol}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        selectedReport.status === 'Recebida'
                          ? 'bg-amber-50 text-amber-700'
                          : selectedReport.status === 'Em Análise'
                            ? 'bg-sky-50 text-sky-700'
                            : selectedReport.status === 'Em Investigação'
                              ? 'bg-indigo-50 text-indigo-700'
                              : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {selectedReport.status}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-primary">{selectedReport.description}</h2>
                  <p className="mt-1 text-sm text-slate-500">{selectedReport.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-fluent-gray"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {/* Status timeline */}
              <div className="mb-6 rounded-lg border border-fluent-border bg-fluent-gray p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Andamento</p>
                <div className="flex items-center gap-1">
                  {statusSteps.map((step, i) => {
                    const current = statusIndex(selectedReport.status);
                    const done = i <= current;
                    return (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center gap-1">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                              done ? 'bg-ms-blue text-white' : 'bg-white text-slate-400 border border-fluent-border'
                            }`}
                          >
                            {i + 1}
                          </div>
                          <span className={`text-[10px] ${done ? 'font-semibold text-primary' : 'text-slate-400'}`}>
                            {step}
                          </span>
                        </div>
                        {i < statusSteps.length - 1 && (
                          <div className={`mb-4 h-0.5 flex-1 ${i < current ? 'bg-ms-blue' : 'bg-slate-200'}`} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Relato</h4>
                  <p className="text-sm leading-relaxed text-slate-700">{selectedReport.details}</p>
                </div>
                {selectedReport.involved && (
                  <div>
                    <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Envolvidos</h4>
                    <p className="text-sm text-slate-700">{selectedReport.involved}</p>
                  </div>
                )}
                {selectedReport.evidence && selectedReport.evidence.startsWith('data:image') && (
                  <div>
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Evidência</h4>
                    <img
                      src={selectedReport.evidence}
                      alt="Evidência"
                      className="max-h-48 rounded-lg border border-fluent-border object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex w-full flex-col bg-fluent-gray md:w-[360px]">
              <div className="border-b border-fluent-border bg-white px-5 py-4">
                <h3 className="text-sm font-semibold text-primary">Mensagens</h3>
                <p className="text-[11px] text-slate-400">Comunicação com a unidade de ética</p>
              </div>
              <div className="custom-scrollbar flex-1 space-y-3 overflow-y-auto p-4">
                {selectedReport.messages.length === 0 && (
                  <p className="py-8 text-center text-xs text-slate-400">
                    Ainda não há mensagens. Pode enviar esclarecimentos adicionais.
                  </p>
                )}
                {selectedReport.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[90%] rounded-lg px-3 py-2 text-sm ${
                      msg.sender === 'user'
                        ? 'ml-auto bg-ms-blue text-white'
                        : 'bg-white text-slate-700 border border-fluent-border'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p className={`mt-1 text-[10px] ${msg.sender === 'user' ? 'text-white/70' : 'text-slate-400'}`}>
                      {msg.sender === 'user' ? 'Você' : 'Ética'} · {msg.time}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fluent-border bg-white p-4">
                <div className="flex gap-2">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Escrever mensagem..."
                    className="fluent-input min-h-[72px] resize-none"
                  />
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="btn-primary !px-3 self-end"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackReport;
