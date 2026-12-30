/** Every interface/type of this feature lives in THIS folder. Never inside a component, service or store. */
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface PostFilters {
  search?: string;
}
