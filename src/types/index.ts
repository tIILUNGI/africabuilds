// Tipos principais do sistema Canal de Ética

export interface Message {
  id: string;
  sender: 'user' | 'compliance';
  text: string;
  time: string;
  status: 'sent' | 'seen' | 'read';
}

export type ReportType = 'identified' | 'confidential' | 'anonymous';

export type ReportStatus =
  | 'Recebida'
  | 'Em Análise'
  | 'Em Investigação'
  | 'Concluída';

export type ReportPriority = 'baixa' | 'media' | 'alta' | 'critica';

export interface Report {
  id: string;
  protocol: string;
  category: string;
  description: string;
  details: string;
  involved: string;
  evidence?: string;
  evidenceName?: string;
  evidenceType?: string;
  status: ReportStatus;
  reportType: ReportType;
  priority?: ReportPriority;
  internalNotes?: string;
  assignedTo?: string;
  conclusion?: string;
  reporterName?: string;
  reporterContact?: string;
  createdAt: string;
  lastUpdate: string;
  messages: Message[];
  userId?: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface AuditEvent {
  id: string;
  action: string;
  detail: string;
  actor: string;
  protocol?: string;
  createdAt: string;
}

export interface ReportCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FormStep {
  id: number;
  label: string;
  icon: string;
}
