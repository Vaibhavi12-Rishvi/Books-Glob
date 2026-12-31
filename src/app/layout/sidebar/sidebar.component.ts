import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LayoutService } from '../../core/services/layout.service';
import { AuthService } from '../../core/services/auth.service';
import { NAV_ITEMS } from '../../core/constants/nav.const';
import { environment } from '../../../environments/environment';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly layout = inject(LayoutService);
  readonly t = inject(LanguageService).t;
  private readonly auth = inject(AuthService);
  readonly appName = environment.appName;

  readonly items = computed(() => NAV_ITEMS.filter((i) => this.auth.hasRole(...(i.roles ?? []))));
}
