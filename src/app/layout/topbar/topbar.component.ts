import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { LanguageSwitcherComponent } from '../../shared/components/language-switcher/language-switcher.component';
import { LayoutService } from '../../core/services/layout.service';
import { AuthService } from '../../core/services/auth.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-topbar',
  imports: [Button, LanguageSwitcherComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  readonly layout = inject(LayoutService);
  readonly auth = inject(AuthService);
  readonly t = inject(LanguageService).t;

  toggleMenu(): void {
    // Mobile: slide the drawer. Desktop: collapse to icons.
    if (window.matchMedia('(max-width: 767px)').matches) this.layout.toggleMobileMenu();
    else this.layout.toggleSidebar();
  }
}
