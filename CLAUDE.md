# Project rules for AI assistants (read before writing code)

Stack: Angular 22 standalone + signals + PrimeNG. Full guide: README.md. Reference implementation: `src/app/features/posts`.

## Never do
- Never declare `interface` / `type` / `enum` in a component, service, store, util or constant file. Put them in `src/app/models/<name>.model.ts` (one flat folder for the whole app).
- Never use an inline `template:` or `styles:` string in a component. Use `templateUrl` + `styleUrl` (`.html` + `.scss`). Components are named `<name>.component.ts` with class `<Name>Component`.
- Never inline `style="..."` in HTML or hard-code colors. Use classes and `var(--p-...)` tokens.
- Never call `HttpClient` from a component or page. HTTP and business logic live in `src/app/core/services/*.service.ts` / `*.store.ts` (one flat folder; never inside `features/`).
- Never import `MessageService` / `ConfirmationService` in features. Use `NotificationService` and `ConfirmService`.
- Never create a second loader, spinner, toast container or confirm dialog. They are mounted once in `app.component.html`.
- Never use `window.confirm`/`alert`.
- Never create `<feature>.routes.ts` files. ALL routes go in `src/app/app.routes.ts` (lazy `loadComponent`).
- Never put test code outside `*.spec.ts`.
- Never import `features/*` from `shared/*` or one feature from another.

## Always do
- Lists: extend `core/services/list.store.ts` (server-side pagination, signals, delete = confirm -> API -> toast -> reload). Copy `posts.store.ts`.
- Delete actions: `ConfirmService.delete(name)` before the request, `NotificationService.deleted()` after.
- Common CSS in `src/styles/_common.scss`; component CSS only in that component's `.scss`.
- Components: `inject()`, signals, `input()`/`output()`, new control flow (`@if`, `@for`).
- New feature = `features/<name>/<name>.component.*` (or one sub-folder per screen) + one lazy route in `app.routes.ts` + nav entry. Its model goes in `app/models`, its service/store in `app/core/services`.
- Add a `*.spec.ts` next to every new service, store and component (copy the posts specs). Run `npm test`.
- Finish with `npm run lint && npm run build`. Fix every error; do not disable lint rules.
