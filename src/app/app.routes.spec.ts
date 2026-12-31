import { Routes } from '@angular/router';
import { routes } from './app.routes';

/** Guards the "all routes live in app.routes.ts" rule: every lazy route must resolve to a component. */
describe('app.routes', () => {
  const flat = (list: Routes): Routes => list.flatMap((r) => [r, ...(r.children ? flat(r.children) : [])]);

  it('every loadComponent resolves', async () => {
    for (const route of flat(routes).filter((r) => r.loadComponent)) {
      expect(await (route.loadComponent as () => Promise<unknown>)()).toBeTruthy();
    }
  });

  it('has a catch-all 404 route last', () => {
    expect(routes.at(-1)?.path).toBe('**');
  });
});
