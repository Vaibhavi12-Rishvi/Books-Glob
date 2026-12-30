import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

/** Thin wrapper over PrimeNG toasts so features never touch MessageService directly. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messages = inject(MessageService);

  success(detail: string, summary = 'Success'): void {
    this.messages.add({ severity: 'success', summary, detail });
  }
  error(detail: string, summary = 'Error'): void {
    this.messages.add({ severity: 'error', summary, detail, life: 6000 });
  }
  warn(detail: string, summary = 'Warning'): void {
    this.messages.add({ severity: 'warn', summary, detail });
  }
  /** Standard CRUD messages so every project words them the same way. */
  created(what: string): void {
    this.success(`${what} created successfully.`);
  }
  updated(what: string): void {
    this.success(`${what} updated successfully.`);
  }
  deleted(what: string): void {
    this.success(`${what} deleted successfully.`);
  }
  info(detail: string, summary = 'Info'): void {
    this.messages.add({ severity: 'info', summary, detail });
  }
}
