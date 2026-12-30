import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API } from '../constants/api-endpoints.const';
import { PagedResult } from '../../models/api-response.model';
import { PageQuery } from '../../models/paged-query.model';
import { Post, PostFilters } from '../../models/post.model';

/** HTTP only. No signals, no toasts, no UI. Maps the API shape to our shared PagedResult. */
@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.demoApiBase + API.posts;

  list(query: PageQuery<PostFilters>): Observable<PagedResult<Post>> {
    let params = new HttpParams().set('_page', query.page).set('_limit', query.pageSize);
    if (query.filters.search) params = params.set('q', query.filters.search);

    return this.http.get<Post[]>(this.url, { params, observe: 'response' }).pipe(
      map((res) => ({
        items: res.body ?? [],
        total: Number(res.headers.get('X-Total-Count') ?? 0),
        page: query.page,
        pageSize: query.pageSize,
      })),
    );
  }

  remove(id: number): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
