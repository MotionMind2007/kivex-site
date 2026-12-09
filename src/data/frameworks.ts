import type { PageProps } from '../service/pageService';

export interface FrameworkItem {
  id: string;
  name: string;
  group: 'Web' | 'Mobile';
  pkg: string;
  manager: 'npm' | 'pub';
}

export const NAV_PAGES: { id: PageProps; label: string }[] = [
  { id: 'icons', label: 'Icons' },
  { id: 'docs', label: 'Docs' },
  { id: 'packages', label: 'Packages' },
  { id: 'about', label: 'About' },
];

export const FRAMEWORKS: FrameworkItem[] = [
  { id: 'core', name: 'Core JS', group: 'Web', pkg: 'kivex-icons', manager: 'npm' },
  { id: 'react', name: 'React', group: 'Web', pkg: 'kivex-react', manager: 'npm' },
  { id: 'vue', name: 'Vue', group: 'Web', pkg: 'kivex-vue', manager: 'npm' },
  { id: 'svelte', name: 'Svelte', group: 'Web', pkg: 'kivex-svelte', manager: 'npm' },
  { id: 'solid', name: 'Solid', group: 'Web', pkg: 'kivex-solid', manager: 'npm' },
  { id: 'levelo', name: 'Levelo JS', group: 'Web', pkg: 'kivex-levelo', manager: 'npm' },
  { id: 'rn', name: 'React Native', group: 'Mobile', pkg: 'kivex-react-native', manager: 'npm' },
  { id: 'flutter', name: 'Flutter', group: 'Mobile', pkg: 'kivex_flutter', manager: 'pub' },
];