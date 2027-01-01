import { Component, ElementRef, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { finalize } from 'rxjs';
import { AccountService } from '../../../../core/services/account.service';
import { LanguageService } from '../../../../core/services/language.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { mobileValidator, passwordsMatchValidator } from '../../../../core/utils/auth-validators.util';
import { BookIntent, IntentOption, LegalDocument } from '../../../../models/auth.model';
import { Language } from '../../../../models/language.model';
import { PasswordInputComponent } from '../../../../shared/components/password-input/password-input.component';

/** New parent registration. */
@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule, RouterLink, Button, Dialog, InputText, PasswordInputComponent, Textarea],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
})
export class RegistrationComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly fb = inject(FormBuilder);
  private readonly account = inject(AccountService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);
  private readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly submitting = signal(false);
  /** Title of the legal document being shown, or null when the dialog is closed. */
  readonly legal = signal<LegalDocument | null>(null);

  readonly intents = computed<IntentOption[]>(() => [
    { value: 'donate', icon: 'pi pi-gift', label: this.t().intentDonate },
    { value: 'sell', icon: 'pi pi-tag', label: this.t().intentSell },
    { value: 'buy', icon: 'pi pi-shopping-bag', label: this.t().intentBuy },
    { value: 'all', icon: 'pi pi-heart', label: this.t().intentAll },
  ]);

  readonly form = this.fb.nonNullable.group(
    {
      fullName: ['', Validators.required],
      mobile: ['', [Validators.required, mobileValidator]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      address: ['', Validators.required],
      preferredLanguage: [this.i18n.lang() as Language],
      intent: ['' as BookIntent | '', Validators.required],
      acceptTerms: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatchValidator },
  );

  constructor() {
    // Preferred language follows the header switcher until the user picks one.
    effect(() => {
      const lang = this.i18n.lang();
      const control = this.form.controls.preferredLanguage;
      if (control.pristine) control.setValue(lang);
    });
  }

  /** True once a field has been visited and still has an error. */
  invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  submit(): void {
    const value = this.form.getRawValue();
    if (this.form.invalid || !value.intent) {
      this.form.markAllAsTouched();
      // The form is long on phones: bring the first problem into view.
      this.host.nativeElement
        .querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid, app-password-input.ng-invalid input')
        ?.focus();
      return;
    }
    this.submitting.set(true);
    this.account
      .register({
        fullName: value.fullName.trim(),
        mobile: value.mobile.trim(),
        email: value.email.trim(),
        password: value.password,
        address: value.address.trim(),
        preferredLanguage: value.preferredLanguage,
        intent: value.intent,
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          this.notify.success(this.t().registered);
          void this.router.navigate(['/login']);
        },
        error: () => undefined,
      });
  }
}
