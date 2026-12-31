import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { TranslationKey } from '../../models/language.model';
import { LanguageSwitcherComponent } from '../../shared/components/language-switcher/language-switcher.component';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink, Button, LanguageSwitcherComponent],
  templateUrl: './error.component.html',
  styleUrl: './error.component.scss',
})
export class ErrorComponent {
  readonly data = inject(ActivatedRoute).snapshot.data;
  readonly message = this.data['message'] as TranslationKey;
  readonly t = inject(LanguageService).t;
}
