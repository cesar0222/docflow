import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  catchError,
  concatMap,
  exhaustMap,
  map,
  of,
  switchMap,
  tap,
} from 'rxjs';
import { canTransition, canEdit } from '../../core/models/workflow';
import { DocumentsApiService } from '../../core/services/documents-api.service';
import { RoleService } from '../../core/services/role.service';
import { DocumentsActions } from './documents.actions';

@Injectable()
export class DocumentsEffects {
  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DocumentsActions.load),
      switchMap(() =>
        this.api.getAll().pipe(
          map((documents) => DocumentsActions.loadSuccess({ documents })),
          catchError((e: Error) =>
            of(DocumentsActions.loadFailure({ error: e.message })),
          ),
        ),
      ),
    ),
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DocumentsActions.create),
      exhaustMap(({ data }) =>
        this.api
          .create(DocumentsApiService.newDraft(data, this.roles.userName))
          .pipe(
            map((document) => DocumentsActions.createSuccess({ document })),
            catchError((e: Error) =>
              of(DocumentsActions.createFailure({ error: e.message })),
            ),
          ),
      ),
    ),
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DocumentsActions.update),
      exhaustMap(({ id, data }) =>
        this.api.getById(id).pipe(
          concatMap((doc) => {
            if (!canEdit(doc.status, this.roles.role)) {
              throw new Error(
                'Solo el autor puede editar, y solo mientras el documento está en borrador.',
              );
            }
            return this.api.update({
              ...doc,
              ...data,
              updatedAt: new Date().toISOString(),
            });
          }),
          map((document) => DocumentsActions.updateSuccess({ document })),
          catchError((e: Error) =>
            of(DocumentsActions.updateFailure({ error: e.message })),
          ),
        ),
      ),
    ),
  );

  navigateAfterCreate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(DocumentsActions.createSuccess, DocumentsActions.updateSuccess),
        tap(({ document }) =>
          this.router.navigate(['/documents', document.id]),
        ),
      ),
    { dispatch: false },
  );

  changeStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DocumentsActions.changeStatus),
      concatMap(({ id, to, comment }) =>
        this.api.getById(id).pipe(
          concatMap((doc) => {
            const role = this.roles.role;
            if (!canTransition(doc.status, to, role)) {
              throw new Error(
                `El rol ${role} no puede pasar de ${doc.status} a ${to}`,
              );
            }
            const now = new Date().toISOString();
            return this.api.update({
              ...doc,
              status: to,
              updatedAt: now,
              history: [
                ...doc.history,
                {
                  from: doc.status,
                  to,
                  by: this.roles.userName,
                  role,
                  at: now,
                  comment,
                },
              ],
            });
          }),
          map((document) => DocumentsActions.changeStatusSuccess({ document })),
          catchError((e: Error) =>
            of(DocumentsActions.changeStatusFailure({ error: e.message })),
          ),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private api: DocumentsApiService,
    private roles: RoleService,
    private router: Router,
  ) {}
}
