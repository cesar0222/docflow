import { TestBed } from '@angular/core/testing';
import { StatusBadgeComponent } from './status-badge.component';

describe('StatusBadgeComponent', () => {
  it('muestra la etiqueta en español y la clase del estado', () => {
    TestBed.configureTestingModule({ declarations: [StatusBadgeComponent] });
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    fixture.componentInstance.status = 'IN_REVIEW';
    fixture.detectChanges();

    const badge: HTMLElement = fixture.nativeElement.querySelector('.badge');
    expect(badge.textContent).toBe('En revisión');
    expect(badge.classList).toContain('badge--in_review');
  });
});
