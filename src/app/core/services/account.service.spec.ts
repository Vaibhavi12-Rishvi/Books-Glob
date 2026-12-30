import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { AccountService } from './account.service';

describe('AccountService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), MessageService],
    });
  });

  it('sends nothing and emits no success while the backend is not connected', () => {
    let emitted = false;
    TestBed.inject(AccountService)
      .login({ identifier: '9876543210', password: 'secret123' }, true)
      .subscribe(() => (emitted = true));
    TestBed.inject(HttpTestingController).verify();
    expect(emitted).toBe(false);
  });
});
