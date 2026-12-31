import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

/** Indian mobile number, with or without +91. */
const MOBILE = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const mobileValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '').trim();
  return !value || MOBILE.test(value) ? null : { mobile: true };
};

export const identifierValidator: ValidatorFn = (control) => {
  const value = String(control.value ?? '').trim();
  if (!value || MOBILE.test(value)) return null;
  return value.includes('@') && !Validators.email(control) ? null : { identifier: true };
};

export const passwordsMatchValidator: ValidatorFn = (group) =>
  group.get('password')?.value === group.get('confirmPassword')?.value ? null : { mismatch: true };
