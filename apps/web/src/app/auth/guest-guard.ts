import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const guestGuard: CanActivateFn = async () => {
  const authService = inject(Auth);
  const router = inject(Router);

  const user =
    authService.currentUser() === undefined
      ? await authService.loadCurrentUser()
      : authService.currentUser();

  return user ? router.createUrlTree(['/']) : true;
};
