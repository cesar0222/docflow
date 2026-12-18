import { Component, Input } from '@angular/core';
import { DocumentStatus, STATUS_LABELS } from '../../../core/models/document.model';

@Component({
  selector: 'app-status-badge',
  template: `<span class="badge" [ngClass]="'badge--' + status.toLowerCase()">{{ labels[status] }}</span>`,
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: DocumentStatus;
  readonly labels = STATUS_LABELS;
}
