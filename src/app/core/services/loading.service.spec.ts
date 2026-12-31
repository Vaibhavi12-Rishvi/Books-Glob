import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;
  beforeEach(() => {
    service = TestBed.inject(LoadingService);
  });

  it('is idle at start', () => {
    expect(service.loading()).toBe(false);
  });

  it('stays loading until every request has finished', () => {
    service.start();
    service.start();
    service.stop();
    expect(service.loading()).toBe(true);
    service.stop();
    expect(service.loading()).toBe(false);
  });

  it('never goes below zero', () => {
    service.stop();
    service.start();
    expect(service.loading()).toBe(true);
  });
});
