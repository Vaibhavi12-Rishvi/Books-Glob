export interface NavItem {
  label: string;
  icon: string;
  route: string;
  /** Only show when the user has one of these roles. Empty = everyone. */
  roles?: string[];
}
