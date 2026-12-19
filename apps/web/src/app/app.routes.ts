import { Routes } from '@angular/router';
import { guestGuard } from './auth/guest-guard';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  // Public page, outside the app shell: only for visitors without a session.
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
    canActivate: [guestGuard],
  },
  // The app (shell with sidebar, topbar, grid and panels): requires a session.
  {
    path: '',
    loadComponent: () => import('./shell/layout/layout').then((m) => m.Layout),
    canActivate: [authGuard],
  },
];
