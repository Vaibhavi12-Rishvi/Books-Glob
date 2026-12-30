import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { AdminLoginComponent } from './admin-login.component';

describe('AdminLogin', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AdminLoginComponent],
      providers: [provideRouter([]), provideHttpClient(), MessageService],
    });
  });

  it('requires a real email address, not a mobile number', () => {
    const cmp = TestBed.createComponent(AdminLoginComponent).componentInstance;
    cmp.form.setValue({ email: '9876543210', password: 'x' });
    expect(cmp.form.invalid).toBe(true);
  });
});
