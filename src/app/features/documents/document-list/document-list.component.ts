import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subject, debounceTime, takeUntil } from 'rxjs';
import { DocumentFilters, JURISDICTIONS, STATUS_LABELS } from '../../../core/models/document.model';
import { RoleService } from '../../../core/services/role.service';
import { DocumentsActions } from '../../../store/documents/documents.actions';
import {
  selectError,
  selectFilteredDocuments,
  selectFilters,
  selectLoading,
} from '../../../store/documents/documents.selectors';

@Component({
  selector: 'app-document-list',
  templateUrl: './document-list.component.html',
  styleUrl: './document-list.component.scss',
})
export class DocumentListComponent implements OnInit, OnDestroy {
  documents$ = this.store.select(selectFilteredDocuments);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);
  role$ = this.roles.role$;

  readonly statuses = Object.entries(STATUS_LABELS);
  readonly jurisdictions = JURISDICTIONS;

  filtersForm = this.fb.nonNullable.group<DocumentFilters>({ status: 'ALL', jurisdiction: 'ALL', search: '' });

  private destroy$ = new Subject<void>();

  constructor(private store: Store, private fb: FormBuilder, private roles: RoleService) {}

  ngOnInit(): void {
    this.store.dispatch(DocumentsActions.load());

    this.store
      .select(selectFilters)
      .pipe(takeUntil(this.destroy$))
      .subscribe((filters) => this.filtersForm.setValue(filters, { emitEvent: false }));

    this.filtersForm.valueChanges
      .pipe(debounceTime(250), takeUntil(this.destroy$))
      .subscribe((filters) => this.store.dispatch(DocumentsActions.setFilters({ filters })));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
