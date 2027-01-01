import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { RegistrationComponent } from './registration.component';

describe('Registration', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RegistrationComponent],
      providers: [provideRouter([]), provideHttpClient(), MessageService],
    });
  });

  const valid = {
    fullName: 'Asha Patel',
    mobile: '9876543210',
    email: 'asha@example.com',
    password: 'secret123',
    confirmPassword: 'secret123',
    address: 'Ahmedabad',
    preferredLanguage: 'gu' as const,
    intent: 'all' as const,
    acceptTerms: true,
  };

  it('accepts a complete form', () => {
    const cmp = TestBed.createComponent(RegistrationComponent).componentInstance;
    cmp.form.setValue(valid);
    expect(cmp.form.valid).toBe(true);
  });

  it('rejects different passwords and unaccepted terms', () => {
    const cmp = TestBed.createComponent(RegistrationComponent).componentInstance;
    cmp.form.setValue({ ...valid, confirmPassword: 'other1234' });
    expect(cmp.form.hasError('mismatch')).toBe(true);
    cmp.form.setValue({ ...valid, acceptTerms: false });
    expect(cmp.form.invalid).toBe(true);
  });
});
