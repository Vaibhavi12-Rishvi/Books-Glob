import { Injectable, effect, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';
import { STORAGE_KEYS } from '../constants/storage-keys.const';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly storage = inject(StorageService);

  readonly sidebarCollapsed = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly darkMode = signal(this.storage.get(STORAGE_KEYS.THEME) === 'dark');

  constructor() {
    effect(() => {
      const dark = this.darkMode();
      document.documentElement.classList.toggle('app-dark', dark);
      this.storage.set(STORAGE_KEYS.THEME, dark ? 'dark' : 'light');
    });
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => !v);
  }
  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }
  toggleDark(): void {
    this.darkMode.update((v) => !v);
  }
}
