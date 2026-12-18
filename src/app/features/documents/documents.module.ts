import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { SharedModule } from '../../shared/shared.module';
import { DocumentsEffects } from '../../store/documents/documents.effects';
import { documentsFeatureKey, documentsReducer } from '../../store/documents/documents.reducer';
import { DocumentDetailComponent } from './document-detail/document-detail.component';
import { DocumentFormComponent } from './document-form/document-form.component';
import { DocumentListComponent } from './document-list/document-list.component';
import { DocumentsRoutingModule } from './documents-routing.module';

@NgModule({
  declarations: [DocumentListComponent, DocumentFormComponent, DocumentDetailComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    DocumentsRoutingModule,
    StoreModule.forFeature(documentsFeatureKey, documentsReducer),
    EffectsModule.forFeature([DocumentsEffects]),
  ],
})
export class DocumentsModule {}
