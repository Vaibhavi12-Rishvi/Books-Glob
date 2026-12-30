import { TestBed } from '@angular/core/testing';
import { LanguageSwitcherComponent } from './language-switcher.component';

describe('LanguageSwitcher', () => {
  it('switches to English when clicked', () => {
    localStorage.clear();
    const fixture = TestBed.createComponent(LanguageSwitcherComponent);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button[lang="en"]').click();
    expect(fixture.componentInstance.i18n.lang()).toBe('en');
  });
});
