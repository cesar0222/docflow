import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthorGuard } from '../../core/guards/author.guard';
import { DocumentDetailComponent } from './document-detail/document-detail.component';
import { DocumentFormComponent } from './document-form/document-form.component';
import { DocumentListComponent } from './document-list/document-list.component';

const routes: Routes = [
  { path: '', component: DocumentListComponent },
  { path: 'new', component: DocumentFormComponent, canActivate: [AuthorGuard] },
  { path: ':id', component: DocumentDetailComponent },
  { path: ':id/edit', component: DocumentFormComponent, canActivate: [AuthorGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocumentsRoutingModule {}
