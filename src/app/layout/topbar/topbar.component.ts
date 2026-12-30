import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { LayoutService } from '../../core/services/layout.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-topbar',
  imports: [Button],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  readonly layout = inject(LayoutService);
  readonly auth = inject(AuthService);

  toggleMenu(): void {
    // Mobile: slide the drawer. Desktop: collapse to icons.
    if (window.matchMedia('(max-width: 767px)').matches) this.layout.toggleMobileMenu();
    else this.layout.toggleSidebar();
  }
}
