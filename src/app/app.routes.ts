import { Routes } from '@angular/router';

import { authGuard } from '../core/guards/auth-guard';
import { publicGuard } from '../core/guards/public-guard';
import { FeaturesE } from '../features/features.types';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('../pages/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: FeaturesE.auth,
    canActivate: [publicGuard],
    children: [
      {
        path: 'register',
        loadComponent: () =>
          import('../pages/register-page/register-page').then((m) => m.RegisterPage),
      },
      {
        path: 'login',
        loadComponent: () => import('../pages/login-page/login-page').then((m) => m.LoginPage),
      },
      {
        path: '',
        redirectTo: 'register',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: FeaturesE.seasons,
    canActivate: [authGuard],
    children: [
      {
        path: 'list',
        loadComponent: () =>
          import('../pages/season-list-page/season-list-page').then((m) => m.SeasonListPage),
      },
      {
        path: ':season',
        loadComponent: () => import('../pages/season-page/season-page').then((m) => m.SeasonPage),
      },
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/home',
  },
];
