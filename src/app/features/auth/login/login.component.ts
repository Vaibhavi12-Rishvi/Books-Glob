import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { finalize } from 'rxjs';
import { AccountService } from '../../../core/services/account.service';
import { LanguageService } from '../../../core/services/language.service';
import { NotificationService } from '../../../core/services/notification.service';
import { identifierValidator, mobileValidator } from '../../../core/utils/auth-validators.util';
import { LoginMethod, SocialProvider, SocialProviderOption } from '../../../models/auth.model';
import { PasswordInputComponent } from '../../../shared/components/password-input/password-input.component';

/** Parent sign-in, with either a password or a one-time code sent to the mobile. */
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, Button, InputText, PasswordInputComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly account = inject(AccountService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);
  readonly t = inject(LanguageService).t;

  readonly providers: SocialProviderOption[] = [
    { id: 'google', name: 'Google', icon: 'pi pi-google' },
    { id: 'microsoft', name: 'Microsoft', icon: 'pi pi-microsoft' },
    { id: 'apple', name: 'Apple', icon: 'pi pi-apple' },
  ];

  readonly method = signal<LoginMethod>('password');
  readonly otpSent = signal(false);
  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    identifier: ['', [Validators.required, identifierValidator]],
    password: ['', Validators.required],
    remember: [true],
  });

  readonly otpForm = this.fb.nonNullable.group({
    mobile: ['', [Validators.required, mobileValidator]],
    otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  social(provider: SocialProvider): void {
    this.account.socialLogin(provider).subscribe();
  }

  /** Switching method always restarts the OTP steps from the beginning. */
  switchMethod(method: LoginMethod): void {
    this.method.set(method);
    this.otpSent.set(false);
    this.otpForm.reset();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { identifier, password, remember } = this.form.getRawValue();
    this.submitting.set(true);
    this.account
      .login({ identifier: identifier.trim(), password }, remember)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/dashboard']),
        error: () => this.notify.error(this.t().loginFailed),
      });
  }

  sendOtp(): void {
    const mobile = this.otpForm.controls.mobile;
    if (mobile.invalid) {
      mobile.markAsTouched();
      return;
    }
    // In preview mode no SMS is sent (the notice says so); the next step is shown for review.
    if (!this.account.connected) this.otpSent.set(true);
    this.submitting.set(true);
    this.account
      .requestOtp(mobile.value.trim())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({ next: () => this.otpSent.set(true), error: () => undefined });
  }

  verifyOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.account
      .verifyOtp(this.otpForm.getRawValue())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/dashboard']),
        error: () => this.notify.error(this.t().loginFailed),
      });
  }
}
