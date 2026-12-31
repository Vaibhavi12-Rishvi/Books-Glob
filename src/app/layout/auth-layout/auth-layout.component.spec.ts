import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Select } from 'primeng/select';
import { By } from '@angular/platform-browser';
import { AuthLayoutComponent } from './auth-layout.component';

describe('AuthLayout', () => {
  it('switches language from the dropdown', () => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [AuthLayoutComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AuthLayoutComponent);
    fixture.detectChanges();

    const select = fixture.debugElement.query(By.directive(Select));
    select.triggerEventHandler('ngModelChange', 'en');

    expect(fixture.componentInstance.i18n.lang()).toBe('en');
  });
});
