import { TestBed } from '@angular/core/testing';
import { AuthVisualComponent } from './auth-visual.component';

describe('AuthVisual', () => {
  const create = () => {
    const fixture = TestBed.createComponent(AuthVisualComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('shows the brand, headline and three features', () => {
    const el = create();
    expect(el.textContent).toContain('BookBridge');
    expect(el.querySelectorAll('.scene__book').length).toBe(6);
    expect(el.querySelector('.scene__accent')?.textContent?.trim()).toBeTruthy();
    expect(el.querySelectorAll('.scene__feature').length).toBe(3);
  });

  it('describes the illustration for screen readers', () => {
    expect(create().querySelector('[role="img"]')?.getAttribute('aria-label')).toBeTruthy();
  });
});
