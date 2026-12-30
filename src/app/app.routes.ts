import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

/**
 * THE ONLY routes file. Never create <feature>.routes.ts.
 * Every screen is lazy-loaded with loadComponent. To add a screen:
 *   1. create features/<name>/<name>.component.(ts|html|scss|spec.ts)
 *   2. add ONE entry in the "private" children below
 *   3. add a menu entry in core/constants/nav.const.ts
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  // Public pages (login, forgot password...)
  {
    path: '',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./layout/auth-layout/auth-layout.component').then((m) => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        title: 'Login',
        loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent),
      },
    ],
  },

  // Private pages (inside sidebar + topbar shell)
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then((m) => m.LayoutComponent),
    children: [
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'posts', // DEMO feature: delete together with features/posts
        title: 'Posts',
        loadComponent: () => import('./features/posts/posts.component').then((m) => m.PostsComponent),
      },
      {
        path: 'settings',
        title: 'Settings',
        loadComponent: () =>
          import('./features/settings/settings.component').then((m) => m.SettingsComponent),
      },
      // ← register new screens here
    ],
  },

  // Errors
  {
    path: '403',
    title: 'Forbidden',
    loadComponent: () => import('./features/errors/error.component').then((m) => m.ErrorComponent),
    data: { code: '403', message: 'You do not have access to this page.' },
  },
  {
    path: '**',
    title: 'Not found',
    loadComponent: () => import('./features/errors/error.component').then((m) => m.ErrorComponent),
    data: { code: '404', message: 'Page not found.' },
  },
];
