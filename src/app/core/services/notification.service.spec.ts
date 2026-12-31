import { TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;
  let add: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    localStorage.setItem('app_language', 'en');
    add = vi.fn();
    TestBed.configureTestingModule({ providers: [{ provide: MessageService, useValue: { add } }] });
    service = TestBed.inject(NotificationService);
  });

  it('shows a success toast', () => {
    service.success('Saved');
    expect(add).toHaveBeenCalledWith({ severity: 'success', summary: 'Success', detail: 'Saved' });
  });

  it('words CRUD messages the same way everywhere', () => {
    service.deleted('Post');
    expect(add).toHaveBeenCalledWith(expect.objectContaining({ detail: 'Post deleted successfully.' }));
  });

  it('keeps error toasts longer on screen', () => {
    service.error('Boom');
    expect(add).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error', life: 6000 }));
  });
});
