import { FormControl } from '@angular/forms';
import { identifierValidator, mobileValidator } from './auth-validators.util';

describe('auth validators', () => {
  const identifier = (value: string) => identifierValidator(new FormControl(value));

  it('accepts a mobile number or an email', () => {
    expect(identifier('9876543210')).toBeNull();
    expect(identifier('+91 9876543210')).toBeNull();
    expect(identifier('parent@example.com')).toBeNull();
  });

  it('rejects anything else', () => {
    expect(identifier('12345')).toBeTruthy();
    expect(identifier('parent')).toBeTruthy();
    expect(mobileValidator(new FormControl('1234567890'))).toBeTruthy();
  });
});
