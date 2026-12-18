import { createReducer, on } from '@ngrx/store';
import { DocumentFilters, TaxDocument } from '../../core/models/document.model';
import { DocumentsActions } from './documents.actions';

export const documentsFeatureKey = 'documents';

export interface DocumentsState {
  documents: TaxDocument[];
  filters: DocumentFilters;
  loading: boolean;
  error: string | null;
}

export const initialState: DocumentsState = {
  documents: [],
  filters: { status: 'ALL', jurisdiction: 'ALL', search: '' },
  loading: false,
  error: null,
};

const upsert = (list: TaxDocument[], doc: TaxDocument) =>
  list.some((d) => d.id === doc.id)
    ? list.map((d) => (d.id === doc.id ? doc : d))
    : [...list, doc];

export const documentsReducer = createReducer(
  initialState,
  on(DocumentsActions.load, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(DocumentsActions.loadSuccess, (state, { documents }) => ({
    ...state,
    documents,
    loading: false,
  })),
  on(
    DocumentsActions.loadFailure,
    DocumentsActions.createFailure,
    DocumentsActions.updateFailure,
    DocumentsActions.changeStatusFailure,
    (state, { error }) => ({ ...state, loading: false, error }),
  ),
  on(
    DocumentsActions.createSuccess,
    DocumentsActions.changeStatusSuccess,
    DocumentsActions.updateSuccess,
    (state, { document }) => ({
      ...state,
      documents: upsert(state.documents, document),
      error: null,
    }),
  ),
  on(DocumentsActions.setFilters, (state, { filters }) => ({
    ...state,
    filters: { ...state.filters, ...filters },
  })),
  on(DocumentsActions.updateSuccess, (state, { document }) => ({
    ...state,
    documents: upsert(state.documents, document),
    error: null,
  })),
);
