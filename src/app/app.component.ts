import { Component } from '@angular/core';
import { ROLE_LABELS, Role } from './core/models/document.model';
import { RoleService } from './core/services/role.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly roles = Object.entries(ROLE_LABELS) as [Role, string][];
  role$ = this.roleService.role$;

  constructor(private roleService: RoleService) {}

  changeRole(event: Event): void {
    this.roleService.setRole((event.target as HTMLSelectElement).value as Role);
  }
}
