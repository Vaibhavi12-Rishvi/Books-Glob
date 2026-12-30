import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PagedResult } from '../../models/api-response.model';
import { PageQuery } from '../../models/paged-query.model';
import { ListStore } from './list.store';
import { Post, PostFilters } from '../../models/post.model';
import { PostsService } from './posts.service';

/** Page state (signals) + page behaviour. Paging, delete popup and toast come from ListStore. */
@Injectable()
export class PostsStore extends ListStore<Post, PostFilters> {
  private readonly api = inject(PostsService);

  protected readonly entityName = 'Post';

  protected fetch(query: PageQuery<PostFilters>): Observable<PagedResult<Post>> {
    return this.api.list(query);
  }
  protected removeRequest(post: Post): Observable<unknown> {
    return this.api.remove(post.id);
  }
  protected label(post: Post): string {
    return `post "${post.title}"`;
  }

  search(text: string): void {
    this.setFilters({ search: text.trim() });
  }
}
