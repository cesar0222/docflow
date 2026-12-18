import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { Observable, ReplaySubject, firstValueFrom, of, throwError } from 'rxjs';
import { Role, TaxDocument } from '../../core/models/document.model';
import { DocumentsApiService } from '../../core/services/documents-api.service';
import { RoleService } from '../../core/services/role.service';
import { DocumentsActions } from './documents.actions';
import { DocumentsEffects } from './documents.effects';

const doc = (overrides: Partial<TaxDocument> = {}): TaxDocument => ({
  id: 1,
  title: 'Declaración anual',
  formType: '1120',
  jurisdiction: 'NY',
  fiscalYear: 2025,
  amount: 1000,
  status: 'DRAFT',
  author: 'Ana Torres',
  updatedAt: '2026-12-01T00:00:00Z',
  history: [],
  ...overrides,
});

describe('DocumentsEffects', () => {
  let actions$: ReplaySubject<Action>;
  let effects: DocumentsEffects;
  let api: jest.Mocked<DocumentsApiService>;
  let router: { navigate: jest.Mock };
  let currentRole: Role;

  beforeEach(() => {
    actions$ = new ReplaySubject<Action>(1);
    currentRole = 'AUTHOR';
    api = {
      getAll: jest.fn(),
      getById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    } as unknown as jest.Mocked<DocumentsApiService>;
    router = { navigate: jest.fn() };

    TestBed.configureTestingModule({
      providers: [
        DocumentsEffects,
        provideMockActions(() => actions$ as Observable<Action>),
        { provide: DocumentsApiService, useValue: api },
        { provide: Router, useValue: router },
        {
          provide: RoleService,
          useValue: {
            get role() {
              return currentRole;
            },
            userName: 'Ana Torres',
          },
        },
      ],
    });
    effects = TestBed.inject(DocumentsEffects);
  });

  describe('load$', () => {
    it('emite loadSuccess con los documentos de la API', async () => {
      api.getAll.mockReturnValue(of([doc()]));
      actions$.next(DocumentsActions.load());

      const result = await firstValueFrom(effects.load$);

      expect(result).toEqual(DocumentsActions.loadSuccess({ documents: [doc()] }));
    });

    it('emite loadFailure con el mensaje si la API falla', async () => {
      api.getAll.mockReturnValue(throwError(() => new Error('Sin conexión')));
      actions$.next(DocumentsActions.load());

      const result = await firstValueFrom(effects.load$);

      expect(result).toEqual(DocumentsActions.loadFailure({ error: 'Sin conexión' }));
    });
  });

  describe('create$', () => {
    it('crea el documento como borrador con el autor actual', async () => {
      api.create.mockReturnValue(of(doc()));
      const data = { title: 'Declaración anual', formType: '1120', jurisdiction: 'NY', fiscalYear: 2025, amount: 1000 };
      actions$.next(DocumentsActions.create({ data }));

      const result = await firstValueFrom(effects.create$);

      const sent = api.create.mock.calls[0][0];
      expect(sent.status).toBe('DRAFT');
      expect(sent.author).toBe('Ana Torres');
      expect(sent.history).toHaveLength(1);
      expect(result).toEqual(DocumentsActions.createSuccess({ document: doc() }));
    });
  });

  describe('changeStatus$', () => {
    it('agrega la transición al historial cuando el rol puede hacerla', async () => {
      api.getById.mockReturnValue(of(doc({ status: 'DRAFT' })));
      api.update.mockImplementation((d) => of(d));
      actions$.next(DocumentsActions.changeStatus({ id: 1, to: 'IN_REVIEW' }));

      const result = await firstValueFrom(effects.changeStatus$);

      const saved = api.update.mock.calls[0][0];
      expect(saved.status).toBe('IN_REVIEW');
      expect(saved.history.at(-1)).toMatchObject({ from: 'DRAFT', to: 'IN_REVIEW', role: 'AUTHOR' });
      expect(result.type).toBe(DocumentsActions.changeStatusSuccess.type);
    });

    it('falla sin guardar cuando el rol no puede hacer la transición', async () => {
      currentRole = 'REVIEWER';
      api.getById.mockReturnValue(of(doc({ status: 'IN_REVIEW' })));
      actions$.next(DocumentsActions.changeStatus({ id: 1, to: 'APPROVED' }));

      const result = await firstValueFrom(effects.changeStatus$);

      expect(api.update).not.toHaveBeenCalled();
      expect(result.type).toBe(DocumentsActions.changeStatusFailure.type);
    });
  });

  describe('update$', () => {
    const data = { title: 'Título corregido', formType: '1120', jurisdiction: 'NY', fiscalYear: 2025, amount: 2000 };

    it('guarda los cambios de un borrador', async () => {
      api.getById.mockReturnValue(of(doc({ status: 'DRAFT' })));
      api.update.mockImplementation((d) => of(d));
      actions$.next(DocumentsActions.update({ id: 1, data }));

      const result = await firstValueFrom(effects.update$);

      expect(api.update.mock.calls[0][0]).toMatchObject({ title: 'Título corregido', amount: 2000, status: 'DRAFT' });
      expect(result.type).toBe(DocumentsActions.updateSuccess.type);
    });

    it('no permite editar un documento que ya no es borrador', async () => {
      api.getById.mockReturnValue(of(doc({ status: 'IN_REVIEW' })));
      actions$.next(DocumentsActions.update({ id: 1, data }));

      const result = await firstValueFrom(effects.update$);

      expect(api.update).not.toHaveBeenCalled();
      expect(result.type).toBe(DocumentsActions.updateFailure.type);
    });
  });

  describe('navigateAfterCreate$', () => {
    it('navega al detalle después de crear', async () => {
      actions$.next(DocumentsActions.createSuccess({ document: doc({ id: 7 }) }));

      await firstValueFrom(effects.navigateAfterCreate$);

      expect(router.navigate).toHaveBeenCalledWith(['/documents', 7]);
    });
  });
});
