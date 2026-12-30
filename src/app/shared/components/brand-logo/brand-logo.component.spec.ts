import { TestBed } from '@angular/core/testing';
import { BrandLogoComponent } from './brand-logo.component';

describe('BrandLogo', () => {
  it('shows the product name', () => {
    const fixture = TestBed.createComponent(BrandLogoComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('BookBridge');
  });
});
