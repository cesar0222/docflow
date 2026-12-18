import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, filter, take, takeUntil } from 'rxjs';
import {
  FORM_TYPES,
  JURISDICTIONS,
  NewTaxDocument,
  TaxDocument,
} from '../../../core/models/document.model';
import { canEdit } from '../../../core/models/workflow';
import { RoleService } from '../../../core/services/role.service';
import { DocumentsActions } from '../../../store/documents/documents.actions';
import {
  selectDocumentById,
  selectError,
} from '../../../store/documents/documents.selectors';

/**
 * Formulario reactivo clásico, usado para crear (/documents/new) y editar (/documents/:id/edit).
 * En la migración se reescribe con Signal Forms.
 */
@Component({
  selector: 'app-document-form',
  templateUrl: './document-form.component.html',
})
export class DocumentFormComponent implements OnInit, OnDestroy {
  readonly formTypes = FORM_TYPES;
  readonly jurisdictions = JURISDICTIONS;
  readonly currentYear = new Date().getFullYear();
  error$ = this.store.select(selectError);

  /** Id del documento en modo edición; null al crear uno nuevo. */
  readonly editId: number | null =
    Number(this.route.snapshot.paramMap.get('id')) || null;
  readOnly = false;

  form = this.fb.nonNullable.group({
    title: [
      '',
      [Validators.required, Validators.minLength(5), Validators.maxLength(120)],
    ],
    formType: ['', Validators.required],
    jurisdiction: ['', Validators.required],
    fiscalYear: [
      this.currentYear - 1,
      [
        Validators.required,
        Validators.min(2015),
        Validators.max(this.currentYear),
      ],
    ],
    amount: [0, [Validators.required, Validators.min(1)]],
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private route: ActivatedRoute,
    private roles: RoleService,
  ) {}

  ngOnInit(): void {
    if (this.editId === null) return;

    // Si se entra directo por URL, el store está vacío.
    this.store.dispatch(DocumentsActions.load());
    this.store
      .select(selectDocumentById(this.editId))
      .pipe(
        filter((doc): doc is TaxDocument => !!doc),
        take(1),
        takeUntil(this.destroy$),
      )
      .subscribe((doc) => {
        this.form.patchValue(doc);
        if (!canEdit(doc.status, this.roles.role)) {
          this.readOnly = true;
          this.form.disable();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  hasError(control: keyof NewTaxDocument, error: string): boolean {
    const c = this.form.controls[control];
    return c.touched && c.hasError(error);
  }

  submit(): void {
    if (this.readOnly) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const data = this.form.getRawValue();
    this.store.dispatch(
      this.editId === null
        ? DocumentsActions.create({ data })
        : DocumentsActions.update({ id: this.editId, data }),
    );
  }
}
