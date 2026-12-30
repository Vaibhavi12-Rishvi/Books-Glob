import { computed, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { PagedResult } from '../../models/api-response.model';
import { PageQuery, TableLazyEvent } from '../../models/paged-query.model';
import { ConfirmService } from './confirm.service';
import { NotificationService } from './notification.service';

/**
 * Signal-based state + server-side pagination, shared by EVERY list screen.
 *
 * A feature store extends this and only supplies fetch / removeRequest / label.
 * Pages never hold list state themselves: they read signals and call methods.
 * Provide the store in the page's `providers: []` so state is dropped with the page.
 */
export abstract class ListStore<T extends { id: number | string }, F extends object = object> {
  protected readonly confirm = inject(ConfirmService);
  protected readonly notify = inject(NotificationService);

  // state: writable signals stay private, the page only sees read-only ones
  private readonly _items = signal<T[]>([]);
  private readonly _total = signal(0);
  private readonly _page = signal(1);
  private readonly _pageSize = signal(10);
  private readonly _filters = signal<F>({} as F);

  readonly items = this._items.asReadonly();
  readonly total = this._total.asReadonly();
  readonly page = this._page.asReadonly();
  readonly pageSize = this._pageSize.asReadonly();
  readonly filters = this._filters.asReadonly();

  // derived
  readonly first = computed(() => (this._page() - 1) * this._pageSize());
  readonly rowsPerPage = [10, 25, 50];

  /** Used in toasts: 'Post' -> "Post deleted successfully." */
  protected abstract readonly entityName: string;
  protected abstract fetch(query: PageQuery<F>): Observable<PagedResult<T>>;
  protected abstract removeRequest(item: T): Observable<unknown>;
  /** Text for the delete popup, e.g. `post "Hello"`. */
  protected abstract label(item: T): string;

  load(): void {
    this.fetch({ page: this._page(), pageSize: this._pageSize(), filters: this._filters() }).subscribe((res) => {
      this._items.set(res.items);
      this._total.set(res.total);
    });
  }

  /** Bind to `(onLazyLoad)` of p-table. */
  onPageChange(event: TableLazyEvent): void {
    const rows = event.rows ?? this._pageSize();
    this._pageSize.set(rows);
    this._page.set(Math.floor((event.first ?? 0) / rows) + 1);
    this.load();
  }

  setFilters(filters: F): void {
    this._filters.set(filters);
    this._page.set(1);
    this.load();
  }

  async remove(item: T): Promise<void> {
    if (!(await this.confirm.delete(this.label(item)))) return;
    this.removeRequest(item).subscribe(() => {
      this.notify.deleted(this.entityName);
      // Deleted the only row on the last page? Step back one page.
      if (this._items().length === 1 && this._page() > 1) this._page.update((p) => p - 1);
      this.load();
    });
  }
}
