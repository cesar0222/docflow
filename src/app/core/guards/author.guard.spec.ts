import { TestBed } from '@angular/core/testing';
import { Router, UrlTree, provideRouter } from '@angular/router';
import { RoleService } from '../services/role.service';
import { AuthorGuard } from './author.guard';

describe('AuthorGuard', () => {
  let guard: AuthorGuard;
  let roles: RoleService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    guard = TestBed.inject(AuthorGuard);
    roles = TestBed.inject(RoleService);
    router = TestBed.inject(Router);
  });

  it('deja pasar al autor', () => {
    roles.setRole('AUTHOR');
    expect(guard.canActivate()).toBe(true);
  });

  it('redirige a la lista a cualquier otro rol', () => {
    roles.setRole('APPROVER');
    const result = guard.canActivate();
    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/documents');
  });
});
