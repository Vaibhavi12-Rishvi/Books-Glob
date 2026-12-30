import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  let service: PostsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(PostsService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('sends page, limit and search, and maps the total from X-Total-Count', () => {
    let result: { total: number; items: unknown[] } | undefined;
    service.list({ page: 2, pageSize: 10, filters: { search: 'abc' } }).subscribe((r) => (result = r));

    const req = http.expectOne((r) => r.url.endsWith('/posts'));
    expect(req.request.params.get('_page')).toBe('2');
    expect(req.request.params.get('_limit')).toBe('10');
    expect(req.request.params.get('q')).toBe('abc');
    req.flush([{ id: 11, userId: 1, title: 't', body: 'b' }], { headers: { 'X-Total-Count': '100' } });

    expect(result?.total).toBe(100);
    expect(result?.items).toHaveLength(1);
  });

  it('deletes by id', () => {
    service.remove(5).subscribe();
    const req = http.expectOne((r) => r.url.endsWith('/posts/5'));
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});
