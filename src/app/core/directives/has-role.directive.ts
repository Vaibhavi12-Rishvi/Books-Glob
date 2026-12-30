import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthService } from '../services/auth.service';

/** Shows the element only if the user has one of the roles: `<button *appHasRole="['admin']">`. */
@Directive({ selector: '[appHasRole]' })
export class HasRoleDirective {
  private readonly auth = inject(AuthService);
  private readonly template = inject(TemplateRef<unknown>);
  private readonly container = inject(ViewContainerRef);

  readonly appHasRole = input.required<string[]>();

  constructor() {
    effect(() => {
      this.container.clear();
      this.auth.user(); // re-run when the user changes
      if (this.auth.hasRole(...this.appHasRole())) this.container.createEmbeddedView(this.template);
    });
  }
}
