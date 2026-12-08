import { Routes } from '@angular/router';
import { Layout } from './shell/layout/layout';

export const routes: Routes = [
  { path: '', component: Layout },
  { path: 'login', loadComponent: () => import('./auth/login/login').then((m) => m.Login) },
];
