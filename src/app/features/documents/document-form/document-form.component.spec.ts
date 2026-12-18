import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule, convertToParamMap, provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Role, TaxDocument } from '../../../core/models/document.model';
import { RoleService } from '../../../core/services/role.service';
import { DocumentsActions } from '../../../store/documents/documents.actions';
import { initialState } from '../../../store/documents/documents.reducer';
import { DocumentFormComponent } from './document-form.component';

const draft: TaxDocument = {
  id: 2,
  title: 'Retención a no residentes',
  formType: '1042',
  jurisdiction: 'CA',
  fiscalYear: 2025,
  amount: 46300,
  status: 'DRAFT',
  author: 'Luis Pérez',
  updatedAt: '2026-12-02T09:10:00Z',
  history: [],
};

/** Crea el componente con un id en la ruta (modo edición) o sin él (modo alta), y con el rol indicado. */
function setup(id: string | null, documents: TaxDocument[] = [], role: Role = 'AUTHOR') {
  TestBed.configureTestingModule({
    declarations: [DocumentFormComponent],
    imports: [ReactiveFormsModule, RouterModule],
    providers: [
      provideRouter([]),
      provideMockStore({ initialState: { documents: { ...initialState, documents } } }),
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap(id ? { id } : {}) } } },
    ],
  });
  TestBed.inject(RoleService).setRole(role);
  const fixture: ComponentFixture<DocumentFormComponent> = TestBed.createComponent(DocumentFormComponent);
  const store = TestBed.inject(MockStore);
  const dispatch = jest.spyOn(store, 'dispatch');
  fixture.detectChanges();
  return { fixture, component: fixture.componentInstance, dispatch };
}

describe('DocumentFormComponent', () => {
  describe('modo alta', () => {
    it('no envía un formulario inválido y muestra los errores', () => {
      const { fixture, component, dispatch } = setup(null);

      component.submit();
      fixture.detectChanges();

      expect(dispatch).not.toHaveBeenCalled();
      expect(fixture.nativeElement.textContent).toContain('El título es obligatorio.');
    });

    it('despacha create con los datos del formulario', () => {
      const { component, dispatch } = setup(null);
      const data = { title: 'Nueva declaración', formType: '1120', jurisdiction: 'NY', fiscalYear: 2025, amount: 500 };

      component.form.setValue(data);
      component.submit();

      expect(dispatch).toHaveBeenCalledWith(DocumentsActions.create({ data }));
    });

    it('rechaza un monto de 0', () => {
      const { component } = setup(null);
      component.form.controls.amount.setValue(0);
      expect(component.form.controls.amount.hasError('min')).toBe(true);
    });
  });

  describe('modo edición', () => {
    it('carga los datos del borrador en el formulario', () => {
      const { component } = setup('2', [draft]);
      expect(component.form.controls.title.value).toBe('Retención a no residentes');
      expect(component.readOnly).toBe(false);
    });

    it('despacha update con el id del documento', () => {
      const { component, dispatch } = setup('2', [draft]);

      component.form.controls.title.setValue('Título corregido');
      component.submit();

      expect(dispatch).toHaveBeenLastCalledWith(
        DocumentsActions.update({ id: 2, data: { ...component.form.getRawValue() } }),
      );
    });

    it('bloquea el formulario si el documento ya no es borrador', () => {
      const { component } = setup('2', [{ ...draft, status: 'IN_REVIEW' }]);
      expect(component.readOnly).toBe(true);
      expect(component.form.disabled).toBe(true);
    });

    it('bloquea el formulario si el rol no es autor', () => {
      const { component } = setup('2', [draft], 'REVIEWER');
      expect(component.readOnly).toBe(true);
    });
  });
});
