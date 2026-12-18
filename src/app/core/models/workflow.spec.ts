import { availableTransitions, canEdit, canTransition } from './workflow';

describe('workflow', () => {
  it('permite al autor enviar un borrador a revisión', () => {
    expect(canTransition('DRAFT', 'IN_REVIEW', 'AUTHOR')).toBe(true);
  });

  it('no permite al revisor aprobar', () => {
    expect(canTransition('IN_REVIEW', 'APPROVED', 'REVIEWER')).toBe(false);
  });

  it('no permite saltar de borrador a firmado', () => {
    expect(canTransition('DRAFT', 'SIGNED', 'APPROVER')).toBe(false);
  });

  it('el aprobador puede aprobar o rechazar un documento en revisión', () => {
    const actions = availableTransitions('IN_REVIEW', 'APPROVER').map((t) => t.to);
    expect(actions).toEqual(['APPROVED', 'REJECTED']);
  });

  it('un documento firmado no tiene acciones para nadie', () => {
    expect(availableTransitions('SIGNED', 'AUTHOR')).toHaveLength(0);
    expect(availableTransitions('SIGNED', 'REVIEWER')).toHaveLength(0);
    expect(availableTransitions('SIGNED', 'APPROVER')).toHaveLength(0);
  });

  it('solo el autor edita, y solo en borrador', () => {
    expect(canEdit('DRAFT', 'AUTHOR')).toBe(true);
    expect(canEdit('IN_REVIEW', 'AUTHOR')).toBe(false);
    expect(canEdit('DRAFT', 'APPROVER')).toBe(false);
  });
});
