import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Select } from 'primeng/select';
import { LanguageService } from '../../core/services/language.service';
import { LanguageOption } from '../../models/language.model';
import { AuthVisualComponent } from './auth-visual/auth-visual.component';

/** Frame for the signed-out screens: illustrated scene and the flowing form panel. */
@Component({
  selector: 'app-auth-layout',
  imports: [FormsModule, Select, RouterOutlet, RouterLink, RouterLinkActive, AuthVisualComponent],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss',
})
export class AuthLayoutComponent {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  /** Each language is written in its own script, so neither is translated. */
  readonly languages: LanguageOption[] = [
    { value: 'gu', label: 'ગુજરાતી' },
    { value: 'en', label: 'English' },
  ];
}
