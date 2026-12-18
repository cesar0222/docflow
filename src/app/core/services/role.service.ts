import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Role } from '../models/document.model';

/** Rol simulado del usuario actual. En una app real vendría del token de autenticación. */
@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly users: Record<Role, string> = {
    AUTHOR: 'Ana Torres',
    REVIEWER: 'Carlos Ruiz',
    APPROVER: 'María Gómez',
  };

  private readonly roleSubject = new BehaviorSubject<Role>('AUTHOR');
  readonly role$ = this.roleSubject.asObservable();

  get role(): Role {
    return this.roleSubject.value;
  }

  get userName(): string {
    return this.users[this.role];
  }

  setRole(role: Role): void {
    this.roleSubject.next(role);
  }
}
