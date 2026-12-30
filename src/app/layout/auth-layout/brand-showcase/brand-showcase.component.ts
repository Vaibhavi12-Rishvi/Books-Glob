import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-brand-showcase',
  templateUrl: './brand-showcase.component.html',
  styleUrl: './brand-showcase.component.scss',
})
export class BrandShowcaseComponent {
  readonly t = inject(LanguageService).t;

  readonly highlights = computed(() => [
    { icon: 'pi pi-shopping-bag', label: this.t().buyBooks },
    { icon: 'pi pi-tag', label: this.t().sellBooks },
    { icon: 'pi pi-gift', label: this.t().donateBooks },
  ]);

  /** Decorative only; positions and timing come from the stylesheet. */
  readonly books = [1, 2, 3, 4];
  readonly particles = Array.from({ length: 16 }, (_, i) => i);
  readonly pages = [1, 2, 3];
}
