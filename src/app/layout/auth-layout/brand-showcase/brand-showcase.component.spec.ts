import { TestBed } from '@angular/core/testing';
import { BrandShowcaseComponent } from './brand-showcase.component';

describe('BrandShowcase', () => {
  const create = () => {
    const fixture = TestBed.createComponent(BrandShowcaseComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('shows every scene of the story in order', () => {
    const sources = Array.from(create().querySelectorAll('.brand__picture'), (img) => img.getAttribute('src'));
    expect(sources.length).toBe(8);
    expect(sources[0]).toBe('story/scene-1.webp');
    expect(sources[7]).toBe('story/scene-8.webp');
  });

  it('describes the animation for screen readers', () => {
    expect(create().querySelector('[role="img"]')?.getAttribute('aria-label')).toBeTruthy();
  });
});
