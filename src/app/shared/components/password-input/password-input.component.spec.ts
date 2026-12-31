import { TestBed } from '@angular/core/testing';
import { PasswordInputComponent } from './password-input.component';

describe('PasswordInput', () => {
  it('shows and hides the password with a button', () => {
    const fixture = TestBed.createComponent(PasswordInputComponent);
    fixture.componentRef.setInput('inputId', 'pw');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('input')?.type).toBe('password');

    el.querySelector('button')?.click();
    fixture.detectChanges();
    expect(el.querySelector('input')?.type).toBe('text');
  });

  it('reports what the user types to the form', () => {
    const fixture = TestBed.createComponent(PasswordInputComponent);
    fixture.componentRef.setInput('inputId', 'pw');
    let value = '';
    fixture.componentInstance.registerOnChange((v) => (value = v));
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'secret123';
    input.dispatchEvent(new Event('input'));
    expect(value).toBe('secret123');
  });
});
