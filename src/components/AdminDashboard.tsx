import React, { useEffect, useMemo, useState } from 'react';
import {
  type Report,
  type Message,
  type User,
  type AuditEvent,
  type ReportPriority,
  REPORT_TYPES,
  STATUS_FLOW,
} from '../utils/reportsStore';
import { storageService, type SystemSettings, type AdminProfile } from '../services/storage';
import { BarChart, DonutChart, HorizontalBars, SparkTrend } from './admin/SimpleCharts';

type Section = 'dashboard' | 'denuncias' | 'relatorios' | 'usuarios' | 'auditoria' | 'config';
type ConfigTab = 'perfil' | 'organizacao' | 'canal' | 'notificacoes' | 'seguranca' | 'dados';

const statusColors: Record<string, string> = {
  Recebida: '#f59e0b',
  'Em Análise': '#0ea5e9',
  'Em Investigação': '#6366f1',
  Concluída: '#059669',
};

const priorityColors: Record<ReportPriority, string> = {
  baixa: 'bg-slate-100 text-slate-600',
  media: 'bg-sky-50 text-sky-700',
  alta: 'bg-amber-50 text-amber-700',
  critica: 'bg-rose-50 text-rose-700',
};

const AdminDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [reports, setReports] = useState<Report[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [audit, setAudit] = useState<AuditEvent[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [reply, setReply] = useState('');
  const [notes, setNotes] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Report['status']>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [configTab, setConfigTab] = useState<ConfigTab>('perfil');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settings, setSettings] = useState<SystemSettings>(storageService.getSettings());
  const [profile, setProfile] = useState<AdminProfile>(storageService.getAdminProfile());
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' });
  const [profileSaved, setProfileSaved] = useState(false);

  const reload = () => {
    setReports(storageService.getReports());
    setUsers(storageService.getUsers());
    setAudit(storageService.getAuditLog());
  };

  useEffect(() => {
    storageService.ensureDemoData();
    reload();
  }, []);

  useEffect(() => {
    if (selectedReport) {
      setNotes(selectedReport.internalNotes || '');
      setConclusion(selectedReport.conclusion || '');
    }
  }, [selectedReport]);

  const systemAdmin = useMemo(() => storageService.getUserByEmail('admin@etica.ao'), []);

  const allUsers = useMemo(() => {
    const list = systemAdmin ? [systemAdmin, ...users] : [...users];
    const seen = new Set<string>();
    return list.filter((u) => {
      if (seen.has(u.email)) return false;
      seen.add(u.email);
      return true;
    });
  }, [systemAdmin, users]);

  const stats = useMemo(() => {
    const byStatus = STATUS_FLOW.map((s) => ({
      label: s,
      value: reports.filter((r) => r.status === s).length,
      color: statusColors[s],
    }));
    const byCategoryMap = new Map<string, number>();
    reports.forEach((r) => byCategoryMap.set(r.category, (byCategoryMap.get(r.category) || 0) + 1));
    const byCategory = Array.from(byCategoryMap.entries())
      .map(([label, value]) => ({ label, value, color: '#1a293c' }))
      .sort((a, b) => b.value - a.value);

    const byType = REPORT_TYPES.map((t) => ({
      label: t.title.replace('Denúncia ', ''),
      value: reports.filter((r) => r.reportType === t.id).length,
      color: t.id === 'anonymous' ? '#059669' : t.id === 'confidential' ? '#0ea5e9' : '#1a293c',
    }));

    const last7 = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = d.toISOString().slice(0, 10);
      return {
        label: d.toLocaleDateString('pt-PT', { weekday: 'short' }),
        value: reports.filter((r) => r.createdAt.slice(0, 10) === key).length,
        color: '#059669',
      };
    });

    const withEvidence = reports.filter((r) => !!r.evidence).length;
    const anonymous = reports.filter((r) => r.reportType === 'anonymous').length;
    const critical = reports.filter((r) => r.priority === 'critica' || r.priority === 'alta').length;
    const resolvedRate =
      reports.length === 0 ? 0 : Math.round((reports.filter((r) => r.status === 'Concluída').length / reports.length) * 100);

    const avgDays =
      reports.filter((r) => r.status === 'Concluída').length === 0
        ? 0
        : Math.round(
            reports
              .filter((r) => r.status === 'Concluída')
              .reduce((sum, r) => {
                const days = (+new Date(r.lastUpdate) - +new Date(r.createdAt)) / 86400000;
                return sum + days;
              }, 0) / reports.filter((r) => r.status === 'Concluída').length
          );

    return {
      byStatus,
      byCategory,
      byType,
      last7,
      withEvidence,
      anonymous,
      critical,
      resolvedRate,
      avgDays,
      messages: reports.reduce((s, r) => s + r.messages.length, 0),
      pending: reports.filter((r) => r.status === 'Recebida').length,
    };
  }, [reports]);

  const categories = useMemo(
    () => Array.from(new Set(reports.map((r) => r.category))).sort(),
    [reports]
  );

  const filteredReports = useMemo(() => {
    return reports
      .filter((r) => {
        if (statusFilter !== 'all' && r.status !== statusFilter) return false;
        if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
        if (typeFilter !== 'all' && r.reportType !== typeFilter) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          return (
            r.protocol.toLowerCase().includes(q) ||
            r.description.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            (r.involved || '').toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [reports, statusFilter, categoryFilter, typeFilter, search]);

  const openReport = (r: Report) => {
    setSelectedReport(r);
    setReply('');
  };

  const handleUpdateStatus = (protocol: string, status: Report['status']) => {
    storageService.updateReportStatus(protocol, status);
    reload();
    const updated = storageService.getReportByProtocol(protocol);
    if (updated) setSelectedReport(updated);
  };

  const handlePriority = (protocol: string, priority: ReportPriority) => {
    storageService.updateReport(protocol, { priority });
    storageService.addAudit({
      action: 'Prioridade',
      detail: `${protocol} → ${priority}`,
      actor: 'Gestor',
      protocol,
    });
    reload();
    const updated = storageService.getReportByProtocol(protocol);
    if (updated) setSelectedReport(updated);
  };

  const handleSaveNotes = () => {
    if (!selectedReport) return;
    storageService.updateReport(selectedReport.protocol, {
      internalNotes: notes,
      conclusion,
    });
    storageService.addAudit({
      action: 'Notas internas',
      detail: `Actualizadas em ${selectedReport.protocol}`,
      actor: 'Gestor',
      protocol: selectedReport.protocol,
    });
    reload();
    const updated = storageService.getReportByProtocol(selectedReport.protocol);
    if (updated) setSelectedReport(updated);
  };

  const handleSendReply = () => {
    if (!reply.trim() || !selectedReport) return;
    const msg: Message = {
      id: crypto.randomUUID(),
      sender: 'compliance',
      text: reply,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    storageService.addMessage(selectedReport.protocol, msg);
    storageService.addAudit({
      action: 'Mensagem enviada',
      detail: `Resposta em ${selectedReport.protocol}`,
      actor: 'Gestor',
      protocol: selectedReport.protocol,
    });
    reload();
    const updated = storageService.getReportByProtocol(selectedReport.protocol);
    if (updated) setSelectedReport(updated);
    setReply('');
  };

  const handleDeleteReport = (protocol: string) => {
    if (!window.confirm(`Eliminar definitivamente ${protocol}?`)) return;
    storageService.deleteReport(protocol);
    setSelectedReport(null);
    reload();
  };

  const handleToggleRole = (user: User) => {
    if (systemAdmin && user.id === systemAdmin.id) return;
    const nextRole: User['role'] = user.role === 'admin' ? 'user' : 'admin';
    storageService.updateUser(user.id, { role: nextRole });
    storageService.addAudit({
      action: 'Permissão',
      detail: `${user.email} → ${nextRole}`,
      actor: 'Gestor',
    });
    reload();
  };

  const handleDeleteUser = (userId: string) => {
    if (systemAdmin && userId === systemAdmin.id) return;
    if (!window.confirm('Remover este utilizador?')) return;
    storageService.deleteUser(userId);
    reload();
  };

  const exportCsv = () => {
    const headers = [
      'Protocolo',
      'Categoria',
      'Tipo',
      'Prioridade',
      'Status',
      'Descricao',
      'Criado',
      'Actualizado',
      'Evidencia',
      'Mensagens',
    ];
    const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
    const rows = filteredReports.map((r) =>
      [
        r.protocol,
        r.category,
        r.reportType,
        r.priority || '',
        r.status,
        r.description,
        new Date(r.createdAt).toLocaleString('pt-PT'),
        new Date(r.lastUpdate).toLocaleString('pt-PT'),
        r.evidence ? 'Sim' : 'Não',
        String(r.messages.length),
      ]
        .map(esc)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio_etica_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    storageService.addAudit({
      action: 'Exportação',
      detail: `CSV com ${filteredReports.length} registos`,
      actor: 'Gestor',
    });
    reload();
  };

  const exportAuditCsv = () => {
    const headers = ['Data', 'Acção', 'Detalhe', 'Actor', 'Protocolo'];
    const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
    const rows = audit.map((e) =>
      [new Date(e.createdAt).toLocaleString('pt-PT'), e.action, e.detail, e.actor, e.protocol || '']
        .map(esc)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `auditoria_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveSettings = () => {
    storageService.saveSettings(settings);
    reload();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const saveProfile = () => {
    const initials = profile.fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
    const next = { ...profile, avatarInitials: initials || 'AD' };
    setProfile(next);
    storageService.saveAdminProfile(next);
    reload();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const savePassword = () => {
    if (!passwordForm.next || passwordForm.next.length < 6) {
      alert('A nova palavra-passe deve ter pelo menos 6 caracteres.');
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      alert('A confirmação não coincide.');
      return;
    }
    storageService.addAudit({
      action: 'Segurança',
      detail: 'Pedido de alteração de palavra-passe registado (demo)',
      actor: profile.fullName,
    });
    setPasswordForm({ current: '', next: '', confirm: '' });
    reload();
    alert('Palavra-passe actualizada na sessão de demonstração.');
  };

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: () => void;
  }) => (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? 'bg-accent-emerald' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${checked ? 'left-5' : 'left-0.5'}`} />
    </button>
  );

  const nav: { id: Section; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'denuncias', label: 'Denúncias', icon: 'assignment' },
    { id: 'relatorios', label: 'Relatórios', icon: 'analytics' },
    { id: 'usuarios', label: 'Utilizadores', icon: 'group' },
    { id: 'auditoria', label: 'Auditoria', icon: 'history' },
    { id: 'config', label: 'Configurações', icon: 'settings' },
  ];

  const sectionTitle: Record<Section, string> = {
    dashboard: 'Dashboard operacional',
    denuncias: 'Gestão de denúncias',
    relatorios: 'Relatórios e indicadores',
    usuarios: 'Utilizadores e permissões',
    auditoria: 'Registo de auditoria',
    config: 'Configurações do sistema',
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light text-slate-700">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-primary text-white transition-transform md:relative md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <img src="/R.png" alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">Gestão</p>
              <h1 className="text-sm font-bold">Canal de Ética</h1>
            </div>
          </div>

          <nav className="custom-scrollbar flex-1 space-y-0.5 overflow-y-auto p-3">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  activeSection === item.id ? 'bg-white/15 font-semibold text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
                {item.id === 'denuncias' && stats.pending > 0 && (
                  <span className="ml-auto rounded-md bg-amber-500 px-1.5 text-[10px] font-bold">{stats.pending}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-300 hover:bg-rose-500/10"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Terminar sessão
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-lg p-2 hover:bg-slate-100 md:hidden" onClick={() => setSidebarOpen((v) => !v)}>
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div>
              <h2 className="text-base font-bold text-primary">{sectionTitle[activeSection]}</h2>
              <p className="text-[11px] text-slate-400">
                {new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={exportCsv} className="btn-secondary !py-2 text-xs">
              <span className="material-symbols-outlined text-[16px]">download</span>
              Exportar
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-700">{profile.fullName}</p>
                <p className="text-[10px] text-slate-400">{profile.jobTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('config');
                  setConfigTab('perfil');
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white"
                title="Abrir perfil"
              >
                {profile.avatarInitials || 'AD'}
              </button>
            </div>
          </div>
        </header>

        <main className="custom-scrollbar flex-1 overflow-y-auto p-4 md:p-6">
          {/* DASHBOARD */}
          {activeSection === 'dashboard' && (
            <div className="space-y-6 animate-in">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Total de denúncias', value: reports.length, icon: 'database', tone: 'bg-slate-100 text-primary' },
                  { label: 'Aguardam triagem', value: stats.pending, icon: 'mark_email_unread', tone: 'bg-amber-50 text-amber-700' },
                  { label: 'Taxa de conclusão', value: `${stats.resolvedRate}%`, icon: 'verified', tone: 'bg-emerald-50 text-emerald-700' },
                  { label: 'Prioridade alta/crítica', value: stats.critical, icon: 'priority_high', tone: 'bg-rose-50 text-rose-700' },
                ].map((k) => (
                  <div key={k.label} className="page-card p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-400">{k.label}</p>
                        <p className="mt-2 text-3xl font-bold text-primary">{k.value}</p>
                      </div>
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.tone}`}>
                        <span className="material-symbols-outlined">{k.icon}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <div className="page-card p-5 lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-bold text-primary">Denúncias nos últimos 7 dias</h3>
                    <SparkTrend values={stats.last7.map((d) => d.value)} />
                  </div>
                  <BarChart data={stats.last7} height={160} />
                </div>
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Por estado</h3>
                  <DonutChart data={stats.byStatus} size={150} />
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Por categoria</h3>
                  <HorizontalBars data={stats.byCategory.slice(0, 6)} />
                </div>
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Por tipo de denúncia</h3>
                  <DonutChart data={stats.byType} size={140} />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="page-card p-5">
                  <p className="text-xs text-slate-400">Anónimas</p>
                  <p className="mt-1 text-2xl font-bold text-primary">{stats.anonymous}</p>
                </div>
                <div className="page-card p-5">
                  <p className="text-xs text-slate-400">Com evidências</p>
                  <p className="mt-1 text-2xl font-bold text-primary">{stats.withEvidence}</p>
                </div>
                <div className="page-card p-5">
                  <p className="text-xs text-slate-400">Tempo médio até conclusão</p>
                  <p className="mt-1 text-2xl font-bold text-primary">{stats.avgDays} dias</p>
                </div>
              </div>

              <div className="page-card overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <h3 className="font-bold text-primary">Denúncias recentes</h3>
                  <button type="button" className="text-xs font-semibold text-accent-emerald" onClick={() => setActiveSection('denuncias')}>
                    Ver todas
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-5 py-3">Protocolo</th>
                        <th className="px-5 py-3">Categoria</th>
                        <th className="px-5 py-3">Estado</th>
                        <th className="px-5 py-3">Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.slice(0, 6).map((r) => (
                        <tr key={r.id} className="cursor-pointer border-t border-slate-50 hover:bg-slate-50" onClick={() => openReport(r)}>
                          <td className="px-5 py-3 font-mono text-xs font-semibold">{r.protocol}</td>
                          <td className="px-5 py-3">{r.category}</td>
                          <td className="px-5 py-3">
                            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: `${statusColors[r.status]}20`, color: statusColors[r.status] }}>
                              {r.status}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-slate-500">{new Date(r.createdAt).toLocaleDateString('pt-PT')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* DENÚNCIAS */}
          {activeSection === 'denuncias' && (
            <div className="space-y-4 animate-in">
              <div className="page-card p-4">
                <div className="grid gap-3 md:grid-cols-4">
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Pesquisar protocolo, categoria..."
                    className="fluent-input md:col-span-2"
                  />
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} className="fluent-input">
                    <option value="all">Todos os estados</option>
                    {STATUS_FLOW.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="fluent-input">
                    <option value="all">Todas as categorias</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="fluent-input md:col-span-2">
                    <option value="all">Todos os tipos</option>
                    {REPORT_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                  </select>
                  <div className="flex items-center gap-2 md:col-span-2">
                    <span className="text-xs text-slate-400">{filteredReports.length} resultado(s)</span>
                    <button type="button" onClick={exportCsv} className="btn-secondary ml-auto !py-2 text-xs">Exportar filtrados</button>
                  </div>
                </div>
              </div>

              <div className="page-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Protocolo</th>
                        <th className="px-4 py-3">Resumo</th>
                        <th className="px-4 py-3">Categoria</th>
                        <th className="px-4 py-3">Tipo</th>
                        <th className="px-4 py-3">Prioridade</th>
                        <th className="px-4 py-3">Estado</th>
                        <th className="px-4 py-3">Actualização</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReports.map((r) => (
                        <tr key={r.id} className="cursor-pointer border-t border-slate-50 hover:bg-slate-50" onClick={() => openReport(r)}>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-primary">{r.protocol}</td>
                          <td className="max-w-[220px] truncate px-4 py-3">{r.description}</td>
                          <td className="px-4 py-3">{r.category}</td>
                          <td className="px-4 py-3 capitalize text-slate-500">{r.reportType}</td>
                          <td className="px-4 py-3">
                            <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${priorityColors[r.priority || 'media']}`}>
                              {r.priority || 'media'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: `${statusColors[r.status]}18`, color: statusColors[r.status] }}>
                              {r.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-400">{new Date(r.lastUpdate).toLocaleString('pt-PT')}</td>
                        </tr>
                      ))}
                      {filteredReports.length === 0 && (
                        <tr>
                          <td colSpan={7} className="px-4 py-16 text-center text-slate-400">Nenhuma denúncia encontrada</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* RELATÓRIOS */}
          {activeSection === 'relatorios' && (
            <div className="space-y-6 animate-in">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">Indicadores consolidados para auditoria e decisão.</p>
                <button type="button" onClick={exportCsv} className="btn-primary !py-2">
                  <span className="material-symbols-outlined text-[18px]">file_download</span>
                  Exportar CSV
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                {[
                  { l: 'Volume total', v: reports.length },
                  { l: 'Mensagens trocadas', v: stats.messages },
                  { l: 'Com evidência', v: `${reports.length ? Math.round((stats.withEvidence / reports.length) * 100) : 0}%` },
                  { l: 'Média resolução', v: `${stats.avgDays}d` },
                ].map((x) => (
                  <div key={x.l} className="page-card p-4">
                    <p className="text-xs text-slate-400">{x.l}</p>
                    <p className="mt-1 text-2xl font-bold text-primary">{x.v}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Pipeline de estados</h3>
                  <BarChart data={stats.byStatus} height={200} />
                </div>
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Distribuição por categoria</h3>
                  <HorizontalBars
                    data={stats.byCategory.map((c, i) => ({
                      ...c,
                      color: ['#1a293c', '#059669', '#0ea5e9', '#6366f1', '#f59e0b', '#ef4444', '#64748b', '#14b8a6'][i % 8],
                    }))}
                  />
                </div>
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Tipologia de denuncia</h3>
                  <DonutChart data={stats.byType} />
                </div>
                <div className="page-card p-5">
                  <h3 className="mb-4 font-bold text-primary">Actividade semanal</h3>
                  <BarChart data={stats.last7} height={200} />
                </div>
              </div>

              <div className="page-card p-5">
                <h3 className="mb-3 font-bold text-primary">Resumo executivo</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  O canal processou <strong>{reports.length}</strong> denúncias. Destas,{' '}
                  <strong>{stats.pending}</strong> aguardam triagem,{' '}
                  <strong>{reports.filter((r) => r.status === 'Em Investigação').length}</strong> estão em investigação e{' '}
                  <strong>{reports.filter((r) => r.status === 'Concluída').length}</strong> foram concluídas
                  (taxa de {stats.resolvedRate}%). {stats.anonymous} denúncias são anónimas e {stats.withEvidence} incluem evidências.
                  O tempo médio até conclusão é de aproximadamente {stats.avgDays} dias.
                </p>
              </div>
            </div>
          )}

          {/* UTILIZADORES */}
          {activeSection === 'usuarios' && (
            <div className="space-y-4 animate-in">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="page-card p-4">
                  <p className="text-xs text-slate-400">Total</p>
                  <p className="text-2xl font-bold text-primary">{allUsers.length}</p>
                </div>
                <div className="page-card p-4">
                  <p className="text-xs text-slate-400">Gestores</p>
                  <p className="text-2xl font-bold text-primary">{allUsers.filter((u) => u.role === 'admin').length}</p>
                </div>
                <div className="page-card p-4">
                  <p className="text-xs text-slate-400">Cidadãos</p>
                  <p className="text-2xl font-bold text-primary">{allUsers.filter((u) => u.role === 'user').length}</p>
                </div>
              </div>

              <div className="page-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Nome</th>
                      <th className="px-4 py-3">E-mail</th>
                      <th className="px-4 py-3">Perfil</th>
                      <th className="px-4 py-3">Desde</th>
                      <th className="px-4 py-3">Acções</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((u) => {
                      const isMe = u.email === 'admin@etica.ao';
                      return (
                        <tr key={u.id} className="border-t border-slate-50">
                          <td className="px-4 py-3 font-semibold text-primary">{u.fullName}</td>
                          <td className="px-4 py-3 text-slate-500">{u.email}</td>
                          <td className="px-4 py-3">
                            <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${u.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-600'}`}>
                              {u.role === 'admin' ? 'Gestor' : 'Utilizador'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-400">{new Date(u.createdAt).toLocaleDateString('pt-PT')}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                disabled={isMe}
                                onClick={() => handleToggleRole(u)}
                                className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold disabled:opacity-40"
                              >
                                Alternar perfil
                              </button>
                              <button
                                type="button"
                                disabled={isMe}
                                onClick={() => handleDeleteUser(u.id)}
                                className="rounded-lg border border-rose-200 px-2 py-1 text-[11px] font-semibold text-rose-600 disabled:opacity-40"
                              >
                                Remover
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AUDITORIA */}
          {activeSection === 'auditoria' && (
            <div className="space-y-4 animate-in">
              <div className="flex justify-end">
                <button type="button" onClick={exportAuditCsv} className="btn-secondary !py-2 text-xs">
                  Exportar auditoria
                </button>
              </div>
              <div className="page-card divide-y divide-slate-100">
                {audit.length === 0 && <p className="p-8 text-center text-slate-400">Sem eventos registados</p>}
                {audit.map((e) => (
                  <div key={e.id} className="flex items-start gap-4 px-5 py-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-primary">
                      <span className="material-symbols-outlined text-[18px]">history</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-primary">{e.action}</p>
                        {e.protocol && <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px]">{e.protocol}</span>}
                      </div>
                      <p className="mt-0.5 text-sm text-slate-500">{e.detail}</p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {e.actor} · {new Date(e.createdAt).toLocaleString('pt-PT')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONFIG */}
          {activeSection === 'config' && (
            <div className="space-y-5 animate-in">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                {(
                  [
                    ['perfil', 'Meu perfil'],
                    ['organizacao', 'Organização'],
                    ['canal', 'Canal'],
                    ['notificacoes', 'Notificações'],
                    ['seguranca', 'Segurança'],
                    ['dados', 'Dados'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setConfigTab(id)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      configTab === id ? 'bg-primary text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {profileSaved && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  Alterações guardadas com sucesso.
                </div>
              )}

              {/* PERFIL */}
              {configTab === 'perfil' && (
                <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
                  <div className="page-card p-6 text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                      {profile.avatarInitials || 'AD'}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-primary">{profile.fullName}</h3>
                    <p className="text-sm text-slate-500">{profile.jobTitle}</p>
                    <p className="mt-1 text-xs text-slate-400">{profile.department}</p>
                    <div className="mt-5 space-y-2 text-left text-xs text-slate-500">
                      <p className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">mail</span>
                        {profile.email}
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">call</span>
                        {profile.phone || 'Sem telefone'}
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {profile.timezone}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="page-card p-5">
                      <h4 className="mb-4 font-bold text-primary">Dados pessoais</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Nome completo</label>
                          <input className="fluent-input" value={profile.fullName} onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">E-mail</label>
                          <input className="fluent-input" type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Telefone</label>
                          <input className="fluent-input" value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Cargo</label>
                          <input className="fluent-input" value={profile.jobTitle} onChange={(e) => setProfile((p) => ({ ...p, jobTitle: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Departamento</label>
                          <input className="fluent-input" value={profile.department} onChange={(e) => setProfile((p) => ({ ...p, department: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Idioma</label>
                          <select className="fluent-input" value={profile.language} onChange={(e) => setProfile((p) => ({ ...p, language: e.target.value }))}>
                            <option value="pt-AO">Português (Angola)</option>
                            <option value="pt-PT">Português (Portugal)</option>
                            <option value="en">English</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Fuso horário</label>
                          <select className="fluent-input" value={profile.timezone} onChange={(e) => setProfile((p) => ({ ...p, timezone: e.target.value }))}>
                            <option value="Africa/Luanda">Africa/Luanda (WAT)</option>
                            <option value="Europe/Lisbon">Europe/Lisbon</option>
                            <option value="UTC">UTC</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Biografia / notas</label>
                          <textarea className="fluent-input min-h-[90px] resize-none" value={profile.bio} onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))} />
                        </div>
                      </div>
                      <button type="button" onClick={saveProfile} className="btn-primary mt-5">
                        Guardar perfil
                      </button>
                    </div>

                    <div className="page-card p-5">
                      <h4 className="mb-4 font-bold text-primary">Alterar palavra-passe</h4>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Actual</label>
                          <input type="password" className="fluent-input" value={passwordForm.current} onChange={(e) => setPasswordForm((p) => ({ ...p, current: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Nova</label>
                          <input type="password" className="fluent-input" value={passwordForm.next} onChange={(e) => setPasswordForm((p) => ({ ...p, next: e.target.value }))} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-500">Confirmar</label>
                          <input type="password" className="fluent-input" value={passwordForm.confirm} onChange={(e) => setPasswordForm((p) => ({ ...p, confirm: e.target.value }))} />
                        </div>
                      </div>
                      <button type="button" onClick={savePassword} className="btn-secondary mt-5">
                        Actualizar palavra-passe
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ORGANIZAÇÃO */}
              {configTab === 'organizacao' && (
                <div className="page-card max-w-3xl space-y-4 p-5">
                  <h4 className="font-bold text-primary">Dados da organização</h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Nome do canal / organização</label>
                      <input className="fluent-input" value={settings.orgName} onChange={(e) => setSettings((s) => ({ ...s, orgName: e.target.value }))} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-500">E-mail institucional</label>
                      <input className="fluent-input" value={settings.orgEmail} onChange={(e) => setSettings((s) => ({ ...s, orgEmail: e.target.value }))} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Telefone</label>
                      <input className="fluent-input" value={settings.orgPhone} onChange={(e) => setSettings((s) => ({ ...s, orgPhone: e.target.value }))} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Morada</label>
                      <input className="fluent-input" value={settings.orgAddress} onChange={(e) => setSettings((s) => ({ ...s, orgAddress: e.target.value }))} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Horário de atendimento</label>
                      <input className="fluent-input" value={settings.supportHours} onChange={(e) => setSettings((s) => ({ ...s, supportHours: e.target.value }))} />
                    </div>
                  </div>
                  <button type="button" onClick={saveSettings} className="btn-primary">Guardar organização</button>
                </div>
              )}

              {/* CANAL */}
              {configTab === 'canal' && (
                <div className="max-w-3xl space-y-4">
                  <div className="page-card divide-y divide-slate-100">
                    {(
                      [
                        ['maintenanceMode', 'Modo manutenção', 'Suspende novas denúncias no portal público'],
                        ['allowAnonymous', 'Denúncias anónimas', 'Permitir denúncias sem identidade'],
                        ['allowConfidential', 'Denúncias confidenciais', 'Identidade só visível à unidade de ética'],
                        ['allowIdentified', 'Denúncias identificadas', 'Permitir denúncias com identificação completa'],
                        ['autoTriage', 'Triagem automática', 'Novas denúncias entram como Recebida'],
                        ['requireEvidence', 'Exigir evidência', 'Obrigar anexo no formulário de denúncia'],
                      ] as const
                    ).map(([key, title, desc]) => (
                      <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
                        <div>
                          <p className="font-semibold text-primary">{title}</p>
                          <p className="text-xs text-slate-400">{desc}</p>
                        </div>
                        <Toggle checked={!!settings[key]} onChange={() => setSettings((s) => ({ ...s, [key]: !s[key] }))} />
                      </div>
                    ))}
                  </div>
                  <div className="page-card grid gap-4 p-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Tamanho máx. de ficheiro (MB)</label>
                      <input type="number" min={1} max={50} className="fluent-input" value={settings.maxFileSizeMb} onChange={(e) => setSettings((s) => ({ ...s, maxFileSizeMb: Number(e.target.value) || 5 }))} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-500">Prioridade por defeito</label>
                      <select className="fluent-input" value={settings.defaultPriority} onChange={(e) => setSettings((s) => ({ ...s, defaultPriority: e.target.value as SystemSettings['defaultPriority'] }))}>
                        <option value="baixa">Baixa</option>
                        <option value="media">Média</option>
                        <option value="alta">Alta</option>
                      </select>
                    </div>
                  </div>
                  <button type="button" onClick={saveSettings} className="btn-primary">Guardar canal</button>
                </div>
              )}

              {/* NOTIFICAÇÕES */}
              {configTab === 'notificacoes' && (
                <div className="max-w-3xl space-y-4">
                  <div className="page-card divide-y divide-slate-100">
                    {(
                      [
                        ['emailAlerts', 'Alertas por e-mail', 'Activar notificações por correio'],
                        ['alertOnNewReport', 'Nova denúncia', 'Avisar quando chega um novo caso'],
                        ['alertOnStatusChange', 'Mudança de estado', 'Avisar quando o estado é alterado'],
                        ['alertOnMessage', 'Nova mensagem', 'Avisar quando há mensagem do denunciante'],
                        ['dailyDigest', 'Resumo diário', 'Enviar digest diário à equipa'],
                      ] as const
                    ).map(([key, title, desc]) => (
                      <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
                        <div>
                          <p className="font-semibold text-primary">{title}</p>
                          <p className="text-xs text-slate-400">{desc}</p>
                        </div>
                        <Toggle checked={!!settings[key]} onChange={() => setSettings((s) => ({ ...s, [key]: !s[key] }))} />
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={saveSettings} className="btn-primary">Guardar notificações</button>
                </div>
              )}

              {/* SEGURANÇA */}
              {configTab === 'seguranca' && (
                <div className="max-w-3xl space-y-4">
                  <div className="page-card divide-y divide-slate-100">
                    {(
                      [
                        ['forceStrongPassword', 'Palavra-passe forte', 'Exigir complexidade mínima'],
                        ['twoFactorHint', 'Sugestão 2FA', 'Incentivar autenticação de dois factores'],
                        ['maskReporterData', 'Mascarar identidade', 'Ocultar dados do denunciante em listagens'],
                      ] as const
                    ).map(([key, title, desc]) => (
                      <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
                        <div>
                          <p className="font-semibold text-primary">{title}</p>
                          <p className="text-xs text-slate-400">{desc}</p>
                        </div>
                        <Toggle checked={!!settings[key]} onChange={() => setSettings((s) => ({ ...s, [key]: !s[key] }))} />
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="font-semibold text-primary">Timeout de sessão (minutos)</p>
                        <p className="text-xs text-slate-400">Encerrar sessão após inactividade</p>
                      </div>
                      <input
                        type="number"
                        min={5}
                        max={480}
                        className="fluent-input w-28"
                        value={settings.sessionTimeoutMin}
                        onChange={(e) => setSettings((s) => ({ ...s, sessionTimeoutMin: Number(e.target.value) || 60 }))}
                      />
                    </div>
                  </div>
                  <button type="button" onClick={saveSettings} className="btn-primary">Guardar segurança</button>
                </div>
              )}

              {/* DADOS */}
              {configTab === 'dados' && (
                <div className="max-w-3xl space-y-4">
                  <div className="page-card divide-y divide-slate-100">
                    {(
                      [
                        ['autoArchiveCompleted', 'Arquivo automático', 'Arquivar casos concluídos após retenção'],
                        ['exportWatermark', 'Marca de água em exportações', 'Identificar ficheiros exportados'],
                      ] as const
                    ).map(([key, title, desc]) => (
                      <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
                        <div>
                          <p className="font-semibold text-primary">{title}</p>
                          <p className="text-xs text-slate-400">{desc}</p>
                        </div>
                        <Toggle checked={!!settings[key]} onChange={() => setSettings((s) => ({ ...s, [key]: !s[key] }))} />
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="font-semibold text-primary">Retenção de dados (dias)</p>
                        <p className="text-xs text-slate-400">Tempo de conservação dos registos</p>
                      </div>
                      <input
                        type="number"
                        min={30}
                        max={3650}
                        className="fluent-input w-28"
                        value={settings.dataRetentionDays}
                        onChange={(e) => setSettings((s) => ({ ...s, dataRetentionDays: Number(e.target.value) || 365 }))}
                      />
                    </div>
                  </div>
                  <div className="page-card p-5">
                    <h4 className="font-bold text-primary">Acções de dados</h4>
                    <p className="mt-1 text-sm text-slate-500">Exportações e manutenção da base local de demonstração.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={exportCsv} className="btn-secondary !py-2">Exportar denúncias CSV</button>
                      <button type="button" onClick={exportAuditCsv} className="btn-secondary !py-2">Exportar auditoria CSV</button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!window.confirm('Recarregar dados de demonstração? Isto não apaga denúncias existentes.')) return;
                          localStorage.removeItem('canal_etica_seeded_v2');
                          storageService.ensureDemoData();
                          reload();
                          alert('Dados de demonstração verificados.');
                        }}
                        className="btn-secondary !py-2"
                      >
                        Verificar dados demo
                      </button>
                    </div>
                  </div>
                  <button type="button" onClick={saveSettings} className="btn-primary">Guardar dados</button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* DETAIL MODAL */}
      {selectedReport && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-3 md:p-6">
          <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl lg:flex-row">
            <div className="custom-scrollbar flex-1 overflow-y-auto border-b border-slate-100 p-5 md:p-7 lg:border-b-0 lg:border-r">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold">{selectedReport.protocol}</span>
                    <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: `${statusColors[selectedReport.status]}18`, color: statusColors[selectedReport.status] }}>
                      {selectedReport.status}
                    </span>
                    <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${priorityColors[selectedReport.priority || 'media']}`}>
                      {selectedReport.priority || 'media'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-primary">{selectedReport.description}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedReport.category} · {selectedReport.reportType} · {new Date(selectedReport.createdAt).toLocaleString('pt-PT')}
                  </p>
                </div>
                <button type="button" onClick={() => setSelectedReport(null)} className="rounded-lg p-2 hover:bg-slate-100">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="mb-5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Pipeline</p>
                <div className="flex flex-wrap gap-2">
                  {STATUS_FLOW.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedReport.protocol, s)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        selectedReport.status === s ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Prioridade</p>
                <div className="flex flex-wrap gap-2">
                  {(['baixa', 'media', 'alta', 'critica'] as ReportPriority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handlePriority(selectedReport.protocol, p)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        selectedReport.priority === p ? 'bg-primary text-white' : priorityColors[p]
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Relato</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{selectedReport.details}</p>
                </div>
                {selectedReport.involved && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Envolvidos</p>
                    <p className="mt-1 text-sm text-slate-700">{selectedReport.involved}</p>
                  </div>
                )}
                {(selectedReport.reporterName || selectedReport.reporterContact) && (
                  <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                    <p className="font-semibold">Identidade (protegida)</p>
                    <p className="mt-1">{selectedReport.reporterName}</p>
                    <p>{selectedReport.reporterContact}</p>
                  </div>
                )}
                {selectedReport.evidence && selectedReport.evidence.startsWith('data:image') && (
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Evidência</p>
                    <img src={selectedReport.evidence} alt="Evidência" className="max-h-48 rounded-xl border border-slate-200 object-cover" />
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Notas internas</label>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="fluent-input mt-1 min-h-[90px] resize-none" />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Conclusão</label>
                    <textarea value={conclusion} onChange={(e) => setConclusion(e.target.value)} className="fluent-input mt-1 min-h-[90px] resize-none" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={handleSaveNotes} className="btn-primary !py-2">
                    Guardar notas
                  </button>
                  <button type="button" onClick={() => handleDeleteReport(selectedReport.protocol)} className="rounded-lg border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600">
                    Eliminar
                  </button>
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col bg-slate-50 lg:w-[360px]">
              <div className="border-b border-slate-200 bg-white px-5 py-4">
                <h4 className="font-bold text-primary">Comunicação</h4>
                <p className="text-[11px] text-slate-400">Canal com o denunciante</p>
              </div>
              <div className="custom-scrollbar flex-1 space-y-3 overflow-y-auto p-4">
                {selectedReport.messages.length === 0 && (
                  <p className="py-10 text-center text-xs text-slate-400">Sem mensagens ainda</p>
                )}
                {selectedReport.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[90%] rounded-xl px-3 py-2 text-sm ${
                      m.sender === 'compliance' ? 'ml-auto bg-primary text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    <p>{m.text}</p>
                    <p className={`mt-1 text-[10px] ${m.sender === 'compliance' ? 'text-white/60' : 'text-slate-400'}`}>
                      {m.sender === 'compliance' ? 'Ética' : 'Denunciante'} · {m.time}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 bg-white p-4">
                <div className="flex gap-2">
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Responder..."
                    className="fluent-input min-h-[70px] resize-none"
                  />
                  <button type="button" onClick={handleSendReply} disabled={!reply.trim()} className="btn-primary !px-3 self-end">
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

export default AdminDashboard;
