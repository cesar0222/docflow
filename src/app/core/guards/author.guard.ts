import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { RoleService } from '../services/role.service';

/**
 * Guard basado en clase (estilo Angular 14–16). Parte de la migración es
 * convertirlo en un guard funcional con inject().
 */
@Injectable({ providedIn: 'root' })
export class AuthorGuard implements CanActivate {
  constructor(private roles: RoleService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    return this.roles.role === 'AUTHOR' ? true : this.router.createUrlTree(['/documents']);
  }
}
