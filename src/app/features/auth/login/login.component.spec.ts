import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { LoginComponent } from './login.component';

describe('Login', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideRouter([]), provideHttpClient(), MessageService],
    });
  });

  const create = () => TestBed.createComponent(LoginComponent).componentInstance;

  it('is invalid when empty', () => {
    expect(create().form.invalid).toBe(true);
  });

  it('accepts a mobile number as the identifier', () => {
    const cmp = create();
    cmp.form.patchValue({ identifier: '9876543210', password: 'x' });
    expect(cmp.form.valid).toBe(true);
  });

  it('does not show the OTP step for an invalid number', () => {
    const cmp = create();
    cmp.switchMethod('otp');
    cmp.sendOtp();
    expect(cmp.otpSent()).toBe(false);
  });
});
