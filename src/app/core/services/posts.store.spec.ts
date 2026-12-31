import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ConfirmService } from './confirm.service';
import { NotificationService } from './notification.service';
import { PostsService } from './posts.service';
import { PostsStore } from './posts.store';
import { Post } from '../../models/post.model';

const post = (id: number): Post => ({ id, userId: 1, title: `t${id}`, body: '' });

describe('PostsStore (ListStore behaviour)', () => {
  let store: PostsStore;
  let api: { list: ReturnType<typeof vi.fn>; remove: ReturnType<typeof vi.fn> };
  let confirm: { delete: ReturnType<typeof vi.fn> };
  let notify: { deleted: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    localStorage.setItem('app_language', 'en');
    api = {
      list: vi.fn().mockReturnValue(of({ items: [post(1), post(2)], total: 25, page: 1, pageSize: 10 })),
      remove: vi.fn().mockReturnValue(of({})),
    };
    confirm = { delete: vi.fn().mockResolvedValue(true) };
    notify = { deleted: vi.fn() };
    TestBed.configureTestingModule({
      providers: [
        PostsStore,
        { provide: PostsService, useValue: api },
        { provide: ConfirmService, useValue: confirm },
        { provide: NotificationService, useValue: notify },
      ],
    });
    store = TestBed.inject(PostsStore);
  });

  it('loads items and total', () => {
    store.load();
    expect(store.items()).toHaveLength(2);
    expect(store.total()).toBe(25);
  });

  it('converts the table event into page + pageSize', () => {
    store.onPageChange({ first: 20, rows: 10 });
    expect(store.page()).toBe(3);
    expect(store.first()).toBe(20);
    expect(api.list).toHaveBeenCalledWith(expect.objectContaining({ page: 3, pageSize: 10 }));
  });

  it('search goes back to page 1', () => {
    store.onPageChange({ first: 20, rows: 10 });
    store.search('  hello ');
    expect(store.page()).toBe(1);
    expect(store.filters()).toEqual({ search: 'hello' });
  });

  it('delete: asks first, then calls the API, toasts and reloads', async () => {
    store.load();
    await store.remove(post(1));
    expect(confirm.delete).toHaveBeenCalledWith('post "t1"');
    expect(api.remove).toHaveBeenCalledWith(1);
    expect(notify.deleted).toHaveBeenCalledWith('Post');
    expect(api.list).toHaveBeenCalledTimes(2);
  });

  it('delete: does nothing when the user cancels', async () => {
    confirm.delete.mockResolvedValue(false);
    await store.remove(post(1));
    expect(api.remove).not.toHaveBeenCalled();
    expect(notify.deleted).not.toHaveBeenCalled();
  });
});
