import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { ForgotPasswordComponent } from './forgot-password.component';

describe('ForgotPassword', () => {
  it('requires a mobile number or email', () => {
    TestBed.configureTestingModule({
      imports: [ForgotPasswordComponent],
      providers: [provideRouter([]), provideHttpClient(), MessageService],
    });
    const cmp = TestBed.createComponent(ForgotPasswordComponent).componentInstance;
    expect(cmp.form.invalid).toBe(true);
    cmp.form.setValue({ identifier: 'parent@example.com' });
    expect(cmp.form.valid).toBe(true);
  });
});
