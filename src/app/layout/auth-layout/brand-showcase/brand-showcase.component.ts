import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

/** Story animation shown beside the sign-in forms: the scenes cross-fade one after another. */
@Component({
  selector: 'app-brand-showcase',
  templateUrl: './brand-showcase.component.html',
  styleUrl: './brand-showcase.component.scss',
})
export class BrandShowcaseComponent {
  readonly t = inject(LanguageService).t;

  /** In story order. Keep the count in step with `$scenes` in the stylesheet. */
  readonly scenes = Array.from({ length: 8 }, (_, i) => `story/scene-${i + 1}.webp`);
  readonly sparks = [1, 2, 3, 4, 5, 6, 7, 8];
}
