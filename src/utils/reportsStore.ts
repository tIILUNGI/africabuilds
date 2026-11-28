// Repositório de denúncias - API para gestão de relatórios
import type { Report, User, Message, ReportType, ReportStatus, ReportPriority, AuditEvent } from '../types';
import { storageService } from '../services/storage';

export const reportsStore = storageService;

export type { Report, User, Message, ReportType, ReportStatus, ReportPriority, AuditEvent };

export const STATUS = {
  received: 'Recebida',
  analysis: 'Em Análise',
  investigation: 'Em Investigação',
  done: 'Concluída',
} as const;

export const STATUS_FLOW: ReportStatus[] = [
  'Recebida',
  'Em Análise',
  'Em Investigação',
  'Concluída',
];

export const REPORT_TYPES: Array<{
  id: ReportType;
  title: string;
  description: string;
  icon: string;
}> = [
  {
    id: 'identified',
    title: 'Denúncia identificada',
    description: 'Informa quem é. A identidade fica associada ao processo.',
    icon: 'badge',
  },
  {
    id: 'confidential',
    title: 'Denúncia confidencial',
    description: 'A identidade fica protegida e só é conhecida pela unidade de ética.',
    icon: 'lock_person',
  },
  {
    id: 'anonymous',
    title: 'Denúncia anónima',
    description: 'Não fornece a identidade. Acompanha apenas com o código.',
    icon: 'visibility_off',
  },
];

export const CATEGORIES = [
  { id: 'corrupcao', title: 'Corrupção', description: 'Suborno, pagamento ilegal.', icon: 'account_balance_wallet' },
  { id: 'fraude', title: 'Fraude', description: 'Desvio, falsificação, manipulação.', icon: 'receipt_long' },
  { id: 'conflito', title: 'Conflito de interesses', description: 'Favorecimento de familiares ou empresas.', icon: 'handshake' },
  { id: 'abuso', title: 'Abuso de poder', description: 'Uso indevido da posição.', icon: 'gavel' },
  { id: 'assedio', title: 'Assédio', description: 'Moral, sexual ou profissional.', icon: 'person_off' },
  { id: 'contratacao', title: 'Contratação', description: 'Manipulação de concursos e contratos.', icon: 'contract' },
  { id: 'recursos', title: 'Uso de recursos', description: 'Viaturas, dinheiro ou equipamentos usados indevidamente.', icon: 'inventory_2' },
  { id: 'outras', title: 'Outras irregularidades', description: 'Situações que não se enquadram acima.', icon: 'policy' },
];

export const STEPS = [
  { id: 1, label: 'TIPO', icon: 'privacy_tip' },
  { id: 2, label: 'CATEGORIA', icon: 'category' },
  { id: 3, label: 'DETALHES', icon: 'description' },
  { id: 4, label: 'ENVOLVIDOS', icon: 'groups' },
  { id: 5, label: 'EVIDÊNCIAS', icon: 'attachment' },
];

export const PROCESS_PIPELINE = [
  'Denúncia',
  'Triagem',
  'Verificação preliminar',
  'Investigação',
  'Evidências',
  'Conclusão',
];
