import { navigate, state } from 'levelojs';

export type PageProps = 'home' | 'icons' | 'docs' | 'packages' | 'about';

export const [activePage, setActivePage] = state<PageProps>('home');
export const [selectedIcon, setSelectedIcon] = state("");

export function navigatePage(path: PageProps, iconName?: string) {
  setActivePage(path);
  if (iconName) {
    setSelectedIcon(iconName);
    navigate(`/icons?icon=${iconName}`);
    return;
  }
  navigate(path === 'home' ? '/' : `/${path}`);
}