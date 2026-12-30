import { TestBed } from '@angular/core/testing';
import { BrandShowcaseComponent } from './brand-showcase.component';

describe('BrandShowcase', () => {
  it('shows the three highlights and the animation', () => {
    const fixture = TestBed.createComponent(BrandShowcaseComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.brand__chip').length).toBe(3);
    expect(fixture.nativeElement.querySelector('.stage__video')).toBeTruthy();
  });
});
