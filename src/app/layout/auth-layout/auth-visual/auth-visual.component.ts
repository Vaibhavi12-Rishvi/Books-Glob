import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

/** Illustrated storybook scene beside the sign-in forms. All motion is CSS. */
@Component({
  selector: 'app-auth-visual',
  templateUrl: './auth-visual.component.html',
  styleUrl: './auth-visual.component.scss',
})
export class AuthVisualComponent {
  readonly t = inject(LanguageService).t;

  /** Keep these counts in step with `$particles` and `$books` in the stylesheet. */
  readonly particles = Array.from({ length: 18 }, (_, i) => i);
  readonly books = [1, 2, 3, 4, 5, 6];
}
