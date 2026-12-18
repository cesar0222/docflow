import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
  DocumentFilters,
  DocumentStatus,
  NewTaxDocument,
  TaxDocument,
} from '../../core/models/document.model';

export const DocumentsActions = createActionGroup({
  source: 'Documents',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ documents: TaxDocument[] }>(),
    'Load Failure': props<{ error: string }>(),

    Create: props<{ data: NewTaxDocument }>(),
    'Create Success': props<{ document: TaxDocument }>(),
    'Create Failure': props<{ error: string }>(),

    'Change Status': props<{
      id: number;
      to: DocumentStatus;
      comment?: string;
    }>(),
    'Change Status Success': props<{ document: TaxDocument }>(),
    'Change Status Failure': props<{ error: string }>(),

    'Update': props<{ id: number; data: NewTaxDocument }>(),
    'Update Success': props<{ document: TaxDocument }>(),
    'Update Failure': props<{ error: string }>(),

    'Set Filters': props<{ filters: Partial<DocumentFilters> }>(),
  },
});
