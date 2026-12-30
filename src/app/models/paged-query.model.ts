/** What a list page sends to the API. `F` = the feature's filter shape. */
export interface PageQuery<F = object> {
  page: number; // 1-based
  pageSize: number;
  filters: F;
}

/** Event emitted by <p-table [lazy] (onLazyLoad)>. */
export interface TableLazyEvent {
  first?: number | null;
  rows?: number | null;
}
