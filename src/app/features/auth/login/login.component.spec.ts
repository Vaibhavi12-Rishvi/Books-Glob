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

  it('is invalid when empty', () => {
    const cmp = TestBed.createComponent(LoginComponent).componentInstance;
    expect(cmp.form.invalid).toBe(true);
  });

  it('is valid with email and password', () => {
    const cmp = TestBed.createComponent(LoginComponent).componentInstance;
    cmp.form.setValue({ email: 'a@b.com', password: 'x' });
    expect(cmp.form.valid).toBe(true);
  });
});
