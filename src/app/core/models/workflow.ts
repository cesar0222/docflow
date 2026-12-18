import { DocumentStatus, Role } from './document.model';

/** Una transición permitida del flujo: qué rol puede mover un documento de un estado a otro. */
export interface Transition {
  from: DocumentStatus;
  to: DocumentStatus;
  role: Role;
  label: string;
}

export const TRANSITIONS: Transition[] = [
  { from: 'DRAFT', to: 'IN_REVIEW', role: 'AUTHOR', label: 'Enviar a revisión' },
  { from: 'IN_REVIEW', to: 'APPROVED', role: 'APPROVER', label: 'Aprobar' },
  { from: 'IN_REVIEW', to: 'REJECTED', role: 'REVIEWER', label: 'Rechazar' },
  { from: 'IN_REVIEW', to: 'REJECTED', role: 'APPROVER', label: 'Rechazar' },
  { from: 'REJECTED', to: 'DRAFT', role: 'AUTHOR', label: 'Volver a borrador' },
  { from: 'APPROVED', to: 'SIGNED', role: 'APPROVER', label: 'Firmar' },
];

/** Devuelve las acciones que un rol puede ejecutar sobre un documento en un estado dado. */
export function availableTransitions(status: DocumentStatus, role: Role): Transition[] {
  return TRANSITIONS.filter((t) => t.from === status && t.role === role);
}

export function canTransition(from: DocumentStatus, to: DocumentStatus, role: Role): boolean {
  return TRANSITIONS.some((t) => t.from === from && t.to === to && t.role === role);
}

/** Solo el autor puede editar, y solo mientras el documento está en borrador. */
export function canEdit(status: DocumentStatus, role: Role): boolean {
  return status === 'DRAFT' && role === 'AUTHOR';
}
