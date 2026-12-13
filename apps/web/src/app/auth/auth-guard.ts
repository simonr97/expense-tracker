import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(Auth);
  const router = inject(Router);

  const user =
    authService.currentUser() === undefined
      ? await authService.loadCurrentUser()
      : authService.currentUser();

  return user ? true : router.createUrlTree(['/login']);
};
