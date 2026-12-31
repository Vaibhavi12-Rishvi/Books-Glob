import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { LanguageService } from './language.service';
import { PagedResult } from '../../models/api-response.model';
import { PageQuery } from '../../models/paged-query.model';
import { ListStore } from './list.store';
import { Post, PostFilters } from '../../models/post.model';
import { PostsService } from './posts.service';

/** Page state (signals) + page behaviour. Paging, delete popup and toast come from ListStore. */
@Injectable()
export class PostsStore extends ListStore<Post, PostFilters> {
  private readonly api = inject(PostsService);
  private readonly i18n = inject(LanguageService);

  protected get entityName(): string {
    return this.i18n.t().postEntity;
  }

  protected fetch(query: PageQuery<PostFilters>): Observable<PagedResult<Post>> {
    return this.api.list(query);
  }
  protected removeRequest(post: Post): Observable<unknown> {
    return this.api.remove(post.id);
  }
  protected label(post: Post): string {
    return `${this.i18n.t().postItem} "${post.title}"`;
  }

  search(text: string): void {
    this.setFilters({ search: text.trim() });
  }
}
