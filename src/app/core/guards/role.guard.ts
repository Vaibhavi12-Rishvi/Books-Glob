import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Usage: add `canActivate: [roleGuard]` and `data: { roles: ['admin'] }` to a route. */
export const roleGuard: CanActivateFn = (route) => {
  const roles = (route.data['roles'] as string[] | undefined) ?? [];
  return inject(AuthService).hasRole(...roles) ? true : inject(Router).createUrlTree(['/403']);
};
