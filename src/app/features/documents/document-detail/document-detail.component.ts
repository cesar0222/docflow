import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { ROLE_LABELS, TaxDocument } from '../../../core/models/document.model';
import { Transition, availableTransitions, canEdit } from '../../../core/models/workflow';
import { RoleService } from '../../../core/services/role.service';
import { DocumentsActions } from '../../../store/documents/documents.actions';
import {
  selectDocumentById,
  selectError,
} from '../../../store/documents/documents.selectors';

interface DetailVm {
  doc: TaxDocument | undefined;
  actions: Transition[];
  canEdit: boolean;
}

@Component({
  selector: 'app-document-detail',
  templateUrl: './document-detail.component.html',
})
export class DocumentDetailComponent implements OnInit {
  readonly roleLabels = ROLE_LABELS;
  error$ = this.store.select(selectError);
  comment = '';

  vm$: Observable<DetailVm> = combineLatest([
    this.route.paramMap.pipe(
      switchMap((p) =>
        this.store.select(selectDocumentById(Number(p.get('id')))),
      ),
    ),
    this.roles.role$,
  ]).pipe(
    map(([doc, role]) => ({
      doc,
      actions: doc ? availableTransitions(doc.status, role) : [],
      canEdit: !!doc && canEdit(doc.status, role),
    })),
  );

  constructor(
    private route: ActivatedRoute,
    private store: Store,
    private roles: RoleService,
  ) {}

  ngOnInit(): void {
    // Si se entra directo por URL, el store está vacío.
    this.store.dispatch(DocumentsActions.load());
  }

  run(doc: TaxDocument, action: Transition): void {
    if (action.to === 'REJECTED' && !this.comment.trim()) {
      alert('Escribe un comentario para explicar el rechazo.');
      return;
    }
    this.store.dispatch(
      DocumentsActions.changeStatus({
        id: doc.id,
        to: action.to,
        comment: this.comment.trim() || undefined,
      }),
    );
    this.comment = '';
  }
}
