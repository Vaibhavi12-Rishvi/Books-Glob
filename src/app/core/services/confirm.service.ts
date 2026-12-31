import { Injectable, inject } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { LanguageService } from './language.service';
import { ConfirmOptions } from '../../models/confirm-options.model';

/**
 * The ONLY way to ask "are you sure?". Uses the single <p-confirmdialog /> in app.html.
 * Resolves true on accept, false on reject/close.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly confirmation = inject(ConfirmationService);
  private readonly i18n = inject(LanguageService);

  /** Delete confirmation: `if (await confirm.delete('post "Hello"')) { ... }` */
  delete(itemName = this.i18n.t().thisItem): Promise<boolean> {
    const t = this.i18n.t();
    return this.ask({
      header: t.confirmDeleteTitle,
      message: t.confirmDeleteMessage.replace('{item}', () => itemName),
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: t.delete,
      danger: true,
    });
  }

  /** Any other confirmation (discard changes, sign out, ...). */
  ask(options: ConfirmOptions): Promise<boolean> {
    return new Promise((resolve) =>
      this.confirmation.confirm({
        header: options.header ?? this.i18n.t().confirmTitle,
        message: options.message,
        icon: options.icon ?? 'pi pi-question-circle',
        acceptLabel: options.acceptLabel ?? this.i18n.t().yes,
        rejectLabel: this.i18n.t().cancel,
        acceptButtonProps: { severity: options.danger ? 'danger' : 'primary' },
        rejectButtonProps: { severity: 'secondary', outlined: true },
        accept: () => resolve(true),
        reject: () => resolve(false),
      }),
    );
  }
}
