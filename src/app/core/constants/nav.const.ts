import { NavItem } from '../../models/nav-item.model';

/** SidebarComponent menu. Add one entry per feature you build. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'navDashboard', icon: 'pi pi-home', route: '/dashboard' },
  { label: 'navPosts', icon: 'pi pi-list', route: '/posts' },
  { label: 'navSettings', icon: 'pi pi-cog', route: '/settings' },
];
