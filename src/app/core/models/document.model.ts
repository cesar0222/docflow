export type DocumentStatus = 'DRAFT' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED' | 'SIGNED';

export type Role = 'AUTHOR' | 'REVIEWER' | 'APPROVER';

export interface HistoryEntry {
  from: DocumentStatus | null;
  to: DocumentStatus;
  by: string;
  role: Role;
  at: string;
  comment?: string;
}

export interface TaxDocument {
  id: number;
  title: string;
  formType: string;
  jurisdiction: string;
  fiscalYear: number;
  amount: number;
  status: DocumentStatus;
  author: string;
  updatedAt: string;
  history: HistoryEntry[];
}

export type NewTaxDocument = Pick<TaxDocument, 'title' | 'formType' | 'jurisdiction' | 'fiscalYear' | 'amount'>;

export interface DocumentFilters {
  status: DocumentStatus | 'ALL';
  jurisdiction: string | 'ALL';
  search: string;
}

export const STATUS_LABELS: Record<DocumentStatus, string> = {
  DRAFT: 'Borrador',
  IN_REVIEW: 'En revisión',
  APPROVED: 'Aprobado',
  REJECTED: 'Rechazado',
  SIGNED: 'Firmado',
};

export const ROLE_LABELS: Record<Role, string> = {
  AUTHOR: 'Autor',
  REVIEWER: 'Revisor',
  APPROVER: 'Aprobador',
};

export const JURISDICTIONS = ['CA', 'DE', 'FL', 'IL', 'NY', 'TX', 'WA'];

export const FORM_TYPES = ['1040', '1042', '1065', '1099-NEC', '1120', '1120-S'];
