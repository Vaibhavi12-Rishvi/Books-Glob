import { Injectable, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { environment } from '../../../environments/environment';
import { TranslationKey } from '../../models/language.model';
import { LanguageService } from '../services/language.service';

/** Route titles are translation keys; the tab title follows the chosen language. */
@Injectable({ providedIn: 'root' })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(LanguageService);
  private readonly page = signal<TranslationKey | undefined>(undefined);

  constructor() {
    super();
    effect(() => {
      const key = this.page();
      const name = environment.appName;
      this.title.setTitle(key ? `${this.i18n.t()[key]} | ${name}` : name);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.page.set(this.buildTitle(snapshot) as TranslationKey | undefined);
  }
}
