import { Injectable, inject } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { ConfirmOptions } from '../../models/confirm-options.model';

/**
 * The ONLY way to ask "are you sure?". Uses the single <p-confirmdialog /> in app.html.
 * Resolves true on accept, false on reject/close.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly confirmation = inject(ConfirmationService);

  /** Delete confirmation: `if (await confirm.delete('post "Hello"')) { ... }` */
  delete(itemName = 'this item'): Promise<boolean> {
    return this.ask({
      header: 'Delete confirmation',
      message: `Are you sure you want to delete ${itemName}? This cannot be undone.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete',
      danger: true,
    });
  }

  /** Any other confirmation (discard changes, sign out, ...). */
  ask(options: ConfirmOptions): Promise<boolean> {
    return new Promise((resolve) =>
      this.confirmation.confirm({
        header: options.header ?? 'Please confirm',
        message: options.message,
        icon: options.icon ?? 'pi pi-question-circle',
        acceptLabel: options.acceptLabel ?? 'Yes',
        rejectLabel: 'Cancel',
        acceptButtonProps: { severity: options.danger ? 'danger' : 'primary' },
        rejectButtonProps: { severity: 'secondary', outlined: true },
        accept: () => resolve(true),
        reject: () => resolve(false),
      }),
    );
  }
}
