import { TestBed } from '@angular/core/testing';
import { Confirmation, ConfirmationService } from 'primeng/api';
import { ConfirmService } from './confirm.service';

describe('ConfirmService', () => {
  let service: ConfirmService;
  let last: Confirmation;

  beforeEach(() => {
    localStorage.setItem('app_language', 'en');
    const confirmation = { confirm: (c: Confirmation) => (last = c) };
    TestBed.configureTestingModule({ providers: [{ provide: ConfirmationService, useValue: confirmation }] });
    service = TestBed.inject(ConfirmService);
  });

  it('delete() resolves true when accepted and names the item', async () => {
    const result = service.delete('post "Hello"');
    expect(last.message).toContain('post "Hello"');
    expect(last.acceptLabel).toBe('Delete');
    last.accept?.();
    expect(await result).toBe(true);
  });

  it('resolves false when rejected', async () => {
    const result = service.ask({ message: 'Discard changes?' });
    last.reject?.();
    expect(await result).toBe(false);
  });
});
