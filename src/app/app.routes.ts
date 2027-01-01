import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

/**
 * `title` and error `message` values are translation keys (core/constants/i18n-*.const.ts).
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
        title: 'titleLogin',
        loadComponent: () =>
          import('./features/auth/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'signup',
        title: 'titleSignup',
        loadComponent: () =>
          import('./features/auth/login/registration/registration.component').then((m) => m.RegistrationComponent),
      },
      {
        path: 'admin/login',
        title: 'titleAdmin',
        loadComponent: () =>
          import('./features/auth/admin-login/admin-login.component').then((m) => m.AdminLoginComponent),
      },
      {
        path: 'forgot-password',
        title: 'titleForgot',
        loadComponent: () =>
          import('./features/auth/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent),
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
        title: 'navDashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'posts', // DEMO feature: delete together with features/posts
        title: 'navPostsTitle',
        loadComponent: () => import('./features/posts/posts.component').then((m) => m.PostsComponent),
      },
      {
        path: 'settings',
        title: 'navSettings',
        loadComponent: () =>
          import('./features/settings/settings.component').then((m) => m.SettingsComponent),
      },
      // ← register new screens here
    ],
  },

  // Errors
  {
    path: '403',
    title: 'titleForbidden',
    loadComponent: () => import('./features/errors/error.component').then((m) => m.ErrorComponent),
    data: { code: '403', message: 'errForbidden' },
  },
  {
    path: '**',
    title: 'titleNotFound',
    loadComponent: () => import('./features/errors/error.component').then((m) => m.ErrorComponent),
    data: { code: '404', message: 'errNotFound' },
  },
];
