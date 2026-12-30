import { NavItem } from '../../models/nav-item.model';

/** SidebarComponent menu. Add one entry per feature you build. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'pi pi-home', route: '/dashboard' },
  { label: 'Posts (demo)', icon: 'pi pi-list', route: '/posts' },
  { label: 'Settings', icon: 'pi pi-cog', route: '/settings' },
];
