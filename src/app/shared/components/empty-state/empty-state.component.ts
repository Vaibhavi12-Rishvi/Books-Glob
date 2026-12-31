import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
})
export class EmptyStateComponent {
  readonly icon = input('pi pi-inbox');
  readonly t = inject(LanguageService).t;
  /** Leave empty for the translated default. */
  readonly message = input('');
}
