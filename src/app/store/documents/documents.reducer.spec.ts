import { TaxDocument } from '../../core/models/document.model';
import { DocumentsActions } from './documents.actions';
import { documentsReducer, initialState } from './documents.reducer';
import { selectFilteredDocuments } from './documents.selectors';

const doc = (id: number, overrides: Partial<TaxDocument> = {}): TaxDocument => ({
  id,
  title: `Doc ${id}`,
  formType: '1120',
  jurisdiction: 'NY',
  fiscalYear: 2025,
  amount: 1000,
  status: 'DRAFT',
  author: 'Ana Torres',
  updatedAt: `2026-12-0${id}T00:00:00Z`,
  history: [],
  ...overrides,
});

describe('documentsReducer', () => {
  it('guarda los documentos al cargar', () => {
    const state = documentsReducer(initialState, DocumentsActions.loadSuccess({ documents: [doc(1), doc(2)] }));
    expect(state.documents).toHaveLength(2);
    expect(state.loading).toBe(false);
  });

  it('reemplaza el documento cuando cambia de estado', () => {
    const loaded = documentsReducer(initialState, DocumentsActions.loadSuccess({ documents: [doc(1)] }));
    const state = documentsReducer(
      loaded,
      DocumentsActions.changeStatusSuccess({ document: doc(1, { status: 'IN_REVIEW' }) }),
    );
    expect(state.documents[0].status).toBe('IN_REVIEW');
  });
});

describe('documentsReducer: edición', () => {
  it('reemplaza el documento editado sin cambiar los demás', () => {
    const loaded = documentsReducer(initialState, DocumentsActions.loadSuccess({ documents: [doc(1), doc(2)] }));
    const state = documentsReducer(
      loaded,
      DocumentsActions.updateSuccess({ document: doc(1, { title: 'Título corregido' }) }),
    );
    expect(state.documents.find((d) => d.id === 1)?.title).toBe('Título corregido');
    expect(state.documents.find((d) => d.id === 2)?.title).toBe('Doc 2');
  });

  it('guarda el error si la edición falla', () => {
    const state = documentsReducer(initialState, DocumentsActions.updateFailure({ error: 'No permitido' }));
    expect(state.error).toBe('No permitido');
  });
});

describe('selectFilteredDocuments', () => {
  const documents = [
    doc(1, { status: 'DRAFT', jurisdiction: 'NY' }),
    doc(2, { status: 'APPROVED', jurisdiction: 'CA', title: 'Retención' }),
    doc(3, { status: 'APPROVED', jurisdiction: 'NY' }),
  ];

  it('filtra por estado y jurisdicción, del más reciente al más antiguo', () => {
    const result = selectFilteredDocuments.projector(documents, {
      status: 'APPROVED',
      jurisdiction: 'ALL',
      search: '',
    });
    expect(result.map((d) => d.id)).toEqual([3, 2]);
  });

  it('busca por texto en el título', () => {
    const result = selectFilteredDocuments.projector(documents, { status: 'ALL', jurisdiction: 'ALL', search: 'reten' });
    expect(result.map((d) => d.id)).toEqual([2]);
  });
});
