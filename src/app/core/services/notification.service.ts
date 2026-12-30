import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { LanguageService } from './language.service';

/** Thin wrapper over PrimeNG toasts so features never touch MessageService directly. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messages = inject(MessageService);
  private readonly i18n = inject(LanguageService);

  success(detail: string, summary = this.i18n.t().toastSuccess): void {
    this.messages.add({ severity: 'success', summary, detail });
  }
  error(detail: string, summary = this.i18n.t().toastError): void {
    this.messages.add({ severity: 'error', summary, detail, life: 6000 });
  }
  warn(detail: string, summary = this.i18n.t().toastWarning): void {
    this.messages.add({ severity: 'warn', summary, detail });
  }
  /** Standard CRUD messages so every project words them the same way. */
  created(what: string): void {
    this.success(this.i18n.t().created.replace('{item}', () => what));
  }
  updated(what: string): void {
    this.success(this.i18n.t().updated.replace('{item}', () => what));
  }
  deleted(what: string): void {
    this.success(this.i18n.t().deleted.replace('{item}', () => what));
  }
  info(detail: string, summary = this.i18n.t().toastInfo): void {
    this.messages.add({ severity: 'info', summary, detail });
  }
}
