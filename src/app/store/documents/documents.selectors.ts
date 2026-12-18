import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DocumentsState, documentsFeatureKey } from './documents.reducer';

export const selectDocumentsState = createFeatureSelector<DocumentsState>(documentsFeatureKey);

export const selectAllDocuments = createSelector(selectDocumentsState, (s) => s.documents);
export const selectFilters = createSelector(selectDocumentsState, (s) => s.filters);
export const selectLoading = createSelector(selectDocumentsState, (s) => s.loading);
export const selectError = createSelector(selectDocumentsState, (s) => s.error);

export const selectFilteredDocuments = createSelector(selectAllDocuments, selectFilters, (docs, f) => {
  const term = f.search.trim().toLowerCase();
  return docs
    .filter((d) => f.status === 'ALL' || d.status === f.status)
    .filter((d) => f.jurisdiction === 'ALL' || d.jurisdiction === f.jurisdiction)
    .filter((d) => !term || d.title.toLowerCase().includes(term) || d.formType.toLowerCase().includes(term))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
});

export const selectDocumentById = (id: number) =>
  createSelector(selectAllDocuments, (docs) => docs.find((d) => d.id === id));
