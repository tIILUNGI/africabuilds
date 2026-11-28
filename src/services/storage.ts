// Serviço de armazenamento local do sistema
import type { Report, User, Message, AuditEvent, ReportStatus, ReportType, ReportPriority } from '../types';

const REPORTS_KEY = 'canal_etica_reports';
const USERS_KEY = 'canal_etica_users';
const AUDIT_KEY = 'canal_etica_audit';
const SETTINGS_KEY = 'canal_etica_settings';
const PROFILE_KEY = 'canal_etica_admin_profile';
const SEEDED_KEY = 'canal_etica_seeded_v2';

export interface AdminProfile {
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  department: string;
  language: string;
  timezone: string;
  avatarInitials: string;
  bio: string;
}

export interface SystemSettings {
  // Canal
  maintenanceMode: boolean;
  allowAnonymous: boolean;
  allowIdentified: boolean;
  allowConfidential: boolean;
  autoTriage: boolean;
  requireEvidence: boolean;
  maxFileSizeMb: number;
  defaultPriority: 'baixa' | 'media' | 'alta';
  // Organização
  orgName: string;
  orgEmail: string;
  orgPhone: string;
  orgAddress: string;
  supportHours: string;
  // Notificações
  emailAlerts: boolean;
  alertOnNewReport: boolean;
  alertOnStatusChange: boolean;
  alertOnMessage: boolean;
  dailyDigest: boolean;
  // Segurança
  sessionTimeoutMin: number;
  forceStrongPassword: boolean;
  twoFactorHint: boolean;
  maskReporterData: boolean;
  // Dados
  dataRetentionDays: number;
  autoArchiveCompleted: boolean;
  exportWatermark: boolean;
}

const defaultSettings: SystemSettings = {
  maintenanceMode: false,
  allowAnonymous: true,
  allowIdentified: true,
  allowConfidential: true,
  autoTriage: true,
  requireEvidence: false,
  maxFileSizeMb: 5,
  defaultPriority: 'media',
  orgName: 'Canal de Ética',
  orgEmail: 'etica@organizacao.ao',
  orgPhone: '+244 900 000 000',
  orgAddress: 'Luanda, Angola',
  supportHours: 'Seg–Sex, 08:00–17:00',
  emailAlerts: true,
  alertOnNewReport: true,
  alertOnStatusChange: true,
  alertOnMessage: true,
  dailyDigest: false,
  sessionTimeoutMin: 60,
  forceStrongPassword: true,
  twoFactorHint: false,
  maskReporterData: true,
  dataRetentionDays: 365,
  autoArchiveCompleted: true,
  exportWatermark: true,
};

const defaultProfile: AdminProfile = {
  fullName: 'Administrador do Sistema',
  email: 'admin@etica.ao',
  phone: '+244 900 000 001',
  jobTitle: 'Gestor de Compliance',
  department: 'Unidade de Ética',
  language: 'pt-AO',
  timezone: 'Africa/Luanda',
  avatarInitials: 'AD',
  bio: 'Responsável pela triagem e acompanhamento das denúncias do canal.',
};

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const storageService = {
  getReports(): Report[] {
    const data = localStorage.getItem(REPORTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getReportByProtocol(protocol: string): Report | undefined {
    return this.getReports().find((r) => r.protocol === protocol);
  },

  saveReport(report: Report): void {
    const reports = this.getReports();
    reports.push(report);
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    this.addAudit({
      action: 'Nova denúncia',
      detail: `Protocolo ${report.protocol} registado (${report.category})`,
      actor: 'Sistema',
      protocol: report.protocol,
    });
  },

  updateReport(protocol: string, data: Partial<Report>): Report | undefined {
    const reports = this.getReports();
    const index = reports.findIndex((r) => r.protocol === protocol);
    if (index === -1) return undefined;
    reports[index] = { ...reports[index], ...data, lastUpdate: new Date().toISOString() };
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    return reports[index];
  },

  updateReportStatus(protocol: string, status: Report['status']): void {
    this.updateReport(protocol, { status });
    this.addAudit({
      action: 'Estado actualizado',
      detail: `Protocolo ${protocol} → ${status}`,
      actor: 'Gestor',
      protocol,
    });
  },

  deleteReport(protocol: string): void {
    const reports = this.getReports().filter((r) => r.protocol !== protocol);
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    this.addAudit({
      action: 'Denúncia removida',
      detail: `Protocolo ${protocol} eliminado`,
      actor: 'Gestor',
      protocol,
    });
  },

  addMessage(protocol: string, message: Message): void {
    const reports = this.getReports();
    const index = reports.findIndex((r) => r.protocol === protocol);
    if (index !== -1) {
      reports[index].messages.push(message);
      reports[index].lastUpdate = new Date().toISOString();
      localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    }
  },

  getReportsByUserId(userId: string): Report[] {
    return this.getReports().filter((r) => r.userId === userId);
  },

  generateProtocol(): string {
    const year = new Date().getFullYear();
    const random = Math.floor(100000 + Math.random() * 900000);
    return `ANG-${year}-${String(random).padStart(6, '0')}`;
  },

  getUsers(): User[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  updateUser(userId: string, data: Partial<User>): User | undefined {
    const users = this.getUsers();
    const index = users.findIndex((u) => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return users[index];
    }
  },

  deleteUser(userId: string): void {
    const users = this.getUsers().filter((u) => u.id !== userId);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getUserByEmail(email: string): User | undefined {
    if (email === 'admin@etica.ao') {
      return {
        id: 'admin-1',
        email: 'admin@etica.ao',
        fullName: 'Administrador do Sistema',
        role: 'admin',
        createdAt: '2025-01-01T00:00:00.000Z',
      };
    }
    return this.getUsers().find((u) => u.email === email);
  },

  getAuditLog(): AuditEvent[] {
    const data = localStorage.getItem(AUDIT_KEY);
    const events: AuditEvent[] = data ? JSON.parse(data) : [];
    return events.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  },

  addAudit(partial: Omit<AuditEvent, 'id' | 'createdAt'>): void {
    const events = this.getAuditLog();
    events.unshift({
      ...partial,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem(AUDIT_KEY, JSON.stringify(events.slice(0, 200)));
  },

  getSettings(): SystemSettings {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? { ...defaultSettings, ...JSON.parse(data) } : { ...defaultSettings };
  },

  saveSettings(settings: SystemSettings): void {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    this.addAudit({
      action: 'Configurações',
      detail: 'Parâmetros do sistema actualizados',
      actor: 'Gestor',
    });
  },

  getAdminProfile(): AdminProfile {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? { ...defaultProfile, ...JSON.parse(data) } : { ...defaultProfile };
  },

  saveAdminProfile(profile: AdminProfile): void {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    this.addAudit({
      action: 'Perfil',
      detail: 'Perfil do gestor actualizado',
      actor: profile.fullName || 'Gestor',
    });
  },

  /** Dados de demonstração para o painel ficar completo */
  ensureDemoData(): void {
    if (localStorage.getItem(SEEDED_KEY) === '1' && this.getReports().length > 0) return;

    const statuses: ReportStatus[] = ['Recebida', 'Em Análise', 'Em Investigação', 'Concluída'];
    const types: ReportType[] = ['anonymous', 'confidential', 'identified'];
    const priorities: ReportPriority[] = ['baixa', 'media', 'alta', 'critica'];
    const categories = [
      'Corrupção',
      'Fraude',
      'Conflito de interesses',
      'Abuso de poder',
      'Assédio',
      'Contratação',
      'Uso de recursos',
      'Outras irregularidades',
    ];

    const demos: Report[] = Array.from({ length: 18 }).map((_, i) => {
      const status = statuses[i % statuses.length];
      const category = categories[i % categories.length];
      const reportType = types[i % types.length];
      const created = daysAgo(25 - i);
      return {
        id: crypto.randomUUID(),
        protocol: `ANG-2026-${String(100100 + i).padStart(6, '0')}`,
        category,
        description: `Caso demonstrativo: ${category.toLowerCase()}`,
        details: `Relato de demonstração sobre ${category.toLowerCase()}. Factos relatados para testes do painel de gestão.`,
        involved: i % 3 === 0 ? 'Nome reservado (área X)' : '',
        status,
        reportType,
        priority: priorities[i % priorities.length],
        internalNotes: status === 'Concluída' ? 'Caso encerrado após verificação.' : '',
        conclusion: status === 'Concluída' ? 'Arquivado com fundamentação.' : '',
        assignedTo: i % 2 === 0 ? 'Unidade de Ética' : 'Equipa de Compliance',
        reporterName: reportType === 'anonymous' ? undefined : `Denunciante ${i + 1}`,
        reporterContact: reportType === 'anonymous' ? undefined : `contacto${i + 1}@email.com`,
        createdAt: created,
        lastUpdate: daysAgo(Math.max(0, 20 - i)),
        messages:
          i % 4 === 0
            ? [
                {
                  id: crypto.randomUUID(),
                  sender: 'compliance',
                  text: 'Recebemos a sua denúncia. Está em triagem.',
                  time: '09:30',
                  status: 'sent',
                },
              ]
            : [],
      };
    });

    if (this.getReports().length === 0) {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(demos));
    }

    if (this.getUsers().length === 0) {
      localStorage.setItem(
        USERS_KEY,
        JSON.stringify([
          {
            id: crypto.randomUUID(),
            email: 'analista@etica.ao',
            fullName: 'Ana Silva',
            role: 'admin',
            createdAt: daysAgo(60),
          },
          {
            id: crypto.randomUUID(),
            email: 'cidadao@email.com',
            fullName: 'João Mendes',
            role: 'user',
            createdAt: daysAgo(40),
          },
          {
            id: crypto.randomUUID(),
            email: 'maria@email.com',
            fullName: 'Maria Costa',
            role: 'user',
            createdAt: daysAgo(20),
          },
        ])
      );
    }

    if (this.getAuditLog().length === 0) {
      demos.slice(0, 8).forEach((r, i) => {
        this.addAudit({
          action: i % 2 === 0 ? 'Nova denúncia' : 'Estado actualizado',
          detail: `${r.protocol} · ${r.category}`,
          actor: i % 2 === 0 ? 'Sistema' : 'Gestor',
          protocol: r.protocol,
        });
      });
    }

    localStorage.setItem(SEEDED_KEY, '1');
  },
};

export default storageService;
