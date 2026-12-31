import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

/** Story animation shown beside the sign-in forms. */
@Component({
  selector: 'app-brand-showcase',
  templateUrl: './brand-showcase.component.html',
  styleUrl: './brand-showcase.component.scss',
})
export class BrandShowcaseComponent {
  readonly t = inject(LanguageService).t;

  readonly animation = 'Magical%20BookBridge%20Reading%20Journey%20(0.25x).gif';
  /** Still frame shown to visitors who prefer reduced motion. */
  readonly poster = 'story/1.webp';
}
