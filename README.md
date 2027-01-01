# BookBridge (Books-Glob)

A web app where parents can donate, sell and buy books. It is available in Gujarati and English.

Built with Angular 22 (standalone components and signals), PrimeNG and Vitest.

## Getting started

You need Node.js 24 (the version Netlify builds with).

```bash
npm install
npm start          # http://localhost:4200
```

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm start`     | Runs the development server           |
| `npm run build` | Builds for production into `dist/`    |
| `npm test`      | Runs the unit tests                   |
| `npm run lint`  | Checks the code                       |

## Current state

- **No backend yet.** `authConnected` is `false`, so the sign-in and registration forms validate,
  show a "design preview" notice and send nothing.
- **API addresses** in `src/environments/` are placeholders (`api.example.com`).
- **PrimeNG licence key** (`primeNgLicenseKey`) is empty, so an "Invalid PrimeUI License" badge is shown.
- **`features/posts`** is a demo. It uses a public test API and is the example to copy for new list screens.

## Screens

| URL                | Screen               | Folder                                  |
| ------------------ | -------------------- | --------------------------------------- |
| `/login`           | Sign in              | `features/auth/login`                   |
| `/signup`          | Registration         | `features/auth/login/registration`      |
| `/forgot-password` | Forgot password      | `features/auth/forgot-password`         |
| `/admin/login`     | Team sign in         | `features/auth/admin-login`             |
| `/dashboard`       | Dashboard            | `features/dashboard`                    |
| `/posts`           | Demo list            | `features/posts`                        |
| `/settings`        | Settings             | `features/settings`                     |

## Project structure

```
src/app
  app.routes.ts    every route in the app
  core/            constants, guards, interceptors, services, stores, utils
  models/          every interface, type and enum
  features/        screens
  layout/          auth-layout (signed out), sidebar and topbar (signed in)
  shared/          reusable components
src/styles/        colours, common styles and breakpoints
public/            images and icons
```

## Conventions

- Components are `<name>.component.ts` with separate `.html` and `.scss` files.
- Interfaces and types go in `app/models`, never beside the component.
- HTTP calls and business logic go in `core/services`, never in a component.
- Use `NotificationService` for toasts and `ConfirmService` for confirmations.
- Use `var(--p-...)` or `var(--bb-...)` tokens for colours. No inline styles.
- Text shown to users goes in `core/constants/i18n-en.const.ts` and `i18n-gu.const.ts`.
- Every new service, store and component has a `*.spec.ts` beside it.
- `shared` never imports from `features`, and one feature never imports from another.

## Adding a screen

1. Create `features/<name>/<name>.component.(ts|html|scss|spec.ts)`.
2. Add a lazy `loadComponent` route in `app.routes.ts`.
3. Add a menu entry in `core/constants/nav.const.ts`.

## Deployment

Netlify builds and deploys the `main` branch. The settings are in `netlify.toml`, including the
redirect that makes direct links such as `/login` work.

Before pushing, run `npm run lint`, `npm test` and `npm run build`.
