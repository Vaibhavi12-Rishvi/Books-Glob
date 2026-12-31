import { TestBed } from '@angular/core/testing';
import { BrandShowcaseComponent } from './brand-showcase.component';

describe('BrandShowcase', () => {
  const create = () => {
    const fixture = TestBed.createComponent(BrandShowcaseComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('shows the animation with a description', () => {
    const el = create();
    expect(el.querySelector('.brand__gif')?.getAttribute('src')).toContain('.gif');
    expect(el.querySelector('.brand__gif')?.getAttribute('alt')).toBeTruthy();
  });

  it('offers a still image to visitors who prefer reduced motion', () => {
    const source = create().querySelector('source');
    expect(source?.getAttribute('media')).toBe('(prefers-reduced-motion: reduce)');
    expect(source?.getAttribute('srcset')).toBe('story/1.webp');
  });
});
