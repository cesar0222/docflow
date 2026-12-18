import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { FORM_TYPES, JURISDICTIONS, NewTaxDocument } from '../../../core/models/document.model';
import { DocumentsActions } from '../../../store/documents/documents.actions';
import { selectError } from '../../../store/documents/documents.selectors';

/**
 * Formulario reactivo clásico. En la migración se reescribe con Signal Forms
 * y se compara cuánto código y cuántas suscripciones desaparecen.
 */
@Component({
  selector: 'app-document-form',
  templateUrl: './document-form.component.html',
})
export class DocumentFormComponent {
  readonly formTypes = FORM_TYPES;
  readonly jurisdictions = JURISDICTIONS;
  readonly currentYear = new Date().getFullYear();
  error$ = this.store.select(selectError);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(120)]],
    formType: ['', Validators.required],
    jurisdiction: ['', Validators.required],
    fiscalYear: [this.currentYear - 1, [Validators.required, Validators.min(2015), Validators.max(this.currentYear)]],
    amount: [0, [Validators.required, Validators.min(1)]],
  });

  constructor(private fb: FormBuilder, private store: Store) {}

  hasError(control: keyof NewTaxDocument, error: string): boolean {
    const c = this.form.controls[control];
    return c.touched && c.hasError(error);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.store.dispatch(DocumentsActions.create({ data: this.form.getRawValue() }));
  }
}
