import { TestBed } from '@angular/core/testing';
import { LoadingService } from '../../../core/services/loading.service';
import { PageLoaderComponent } from './page-loader.component';

describe('PageLoaderComponent', () => {
  it('shows only while a request is running', () => {
    const fixture = TestBed.createComponent(PageLoaderComponent);
    const loading = TestBed.inject(LoadingService);
    const el: HTMLElement = fixture.nativeElement;

    fixture.detectChanges();
    expect(el.querySelector('.app-loader')).toBeNull();

    loading.start();
    fixture.detectChanges();
    expect(el.querySelector('.app-loader')).not.toBeNull();

    loading.stop();
    fixture.detectChanges();
    expect(el.querySelector('.app-loader')).toBeNull();
  });
});
