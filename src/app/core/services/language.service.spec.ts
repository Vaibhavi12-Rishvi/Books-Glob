import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => localStorage.clear());

  it('defaults to Gujarati', () => {
    expect(TestBed.inject(LanguageService).lang()).toBe('gu');
  });

  it('switches and remembers the language', () => {
    const service = TestBed.inject(LanguageService);
    service.use('en');
    expect(service.t().signIn).toBe('Sign In');
    expect(localStorage.getItem('app_language')).toBe('en');
  });
});
