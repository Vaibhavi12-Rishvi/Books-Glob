import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { finalize } from 'rxjs';
import { AccountService } from '../../../core/services/account.service';
import { LanguageService } from '../../../core/services/language.service';
import { NotificationService } from '../../../core/services/notification.service';
import { identifierValidator } from '../../../core/utils/auth-validators.util';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, Button, InputText],
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly account = inject(AccountService);
  private readonly notify = inject(NotificationService);
  readonly t = inject(LanguageService).t;

  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    identifier: ['', [Validators.required, identifierValidator]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.account
      .forgotPassword(this.form.getRawValue().identifier.trim())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.notify.success(this.t().resetSent),
        error: () => undefined,
      });
  }
}
