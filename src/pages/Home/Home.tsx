import {
  ArrowUpRight,
  Bell,
  Calendar,
  Code,
  Copy,
  Database,
  Download,
  Globe,
  Grid2x2,
  Heart,
  Home as HomeIcon,
  Image,
  Layers,
  Lock,
  Mail,
  Search,
  Settings,
  Shield,
  Star,
  Terminal,
  User,
  VideoCamera,
  Zap,
} from 'kivex-levelo';
import { For, Show } from 'levelojs';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { FRAMEWORKS } from '../../data/frameworks';
import {
  copyText,
  getInstallAll,
  getUsageSnippet,
  selectedFw,
  setSelectedFw,
} from '../../service/appService';
import { allIcons } from '../../service/iconStore';
import { navigatePage, setSelectedIcon } from '../../service/pageService';
import './Home.css';

const SHOWCASE_ICONS = [
  { name: 'home', Comp: HomeIcon },
  { name: 'search', Comp: Search },
  { name: 'user', Comp: User },
  { name: 'settings', Comp: Settings },
  { name: 'heart', Comp: Heart },
  { name: 'star', Comp: Star },
  { name: 'bell', Comp: Bell },
  { name: 'mail', Comp: Mail },
  { name: 'lock', Comp: Lock },
  { name: 'calendar', Comp: Calendar },
  { name: 'camera', Comp: VideoCamera },
  { name: 'image', Comp: Image },
  { name: 'download', Comp: Download },
  { name: 'code', Comp: Code },
  { name: 'terminal', Comp: Terminal },
  { name: 'database', Comp: Database },
  { name: 'layers', Comp: Layers },
  { name: 'zap', Comp: Zap },
  { name: 'shield', Comp: Shield },
  { name: 'globe', Comp: Globe },
];

const FEATURES = [
  {
    Icon: Zap,
    title: 'Lightweight',
    desc: 'Every icon is a few hundred bytes of clean SVG, and tree-shaking keeps your bundle small.',
  },
  {
    Icon: Grid2x2,
    title: 'Pixel-perfect',
    desc: 'Drawn on a 24px grid with consistent stroke, padding and rounded joins.',
  },
  {
    Icon: Layers,
    title: '8 packages',
    desc: 'Core JS, React, Vue, Svelte, Solid, Levelo, React Native and Flutter.',
  },
  {
    Icon: Settings,
    title: 'Customizable',
    desc: 'Change size, stroke width and color with simple props.',
  },
];

function formatLiveIconCount(count: number): string {
  if (count <= 0) return '600+';
  const rounded = Math.floor(count / 10) * 10;
  return `${rounded > 0 ? rounded : count}+`;
}

export function Home() {
  const iconCountLabel = () => formatLiveIconCount(allIcons().length);

  const openIconInExplorer = (iconName: string) => {
    setSelectedIcon(iconName);
    navigatePage('icons');
  };

  return (
    <div>
      <section class="kv-hero">
        <div class="kv-glow"></div>

        <h1 class="kv-hero-title">
          Beautiful icons,
          <br />
          <span class="kv-grad">built for every platform.</span>
        </h1>

        <p class="kv-hero-sub">
          <Show when={allIcons().length > 0} fallback={<span>Kivex is an open-source icon library with 600+ lightweight, pixel-perfect SVG icons for web, mobile and desktop. One icon set, 8 packages.</span>}>
            <span>
              Kivex is an open-source icon library with {iconCountLabel()} lightweight,
              pixel-perfect SVG icons for web, mobile and desktop. One icon set, 8 packages.
            </span>
          </Show>
        </p>

        <div class="kv-hero-actions">
          <a
            href="/icons"
            class="kv-btn kv-btn-primary kv-btn-lg"
            onClick={(e: MouseEvent) => {
              e.preventDefault();
              navigatePage('icons');
            }}
          >
            <span>Browse icons</span>
            <ArrowUpRight size={18} strokeWidth={2} />
          </a>

          <button
            type="button"
            class="kv-btn mono kv-btn-cmd"
            onClick={() => copyText('npm install kivex-icons')}
          >
            <span>$ npm install kivex-icons</span>
            <Copy size={16} strokeWidth={2} />
          </button>
        </div>

        <div class="kv-showcase-grid">
          <For each={SHOWCASE_ICONS}>
            {({ name, Comp }) => (
              <button
                type="button"
                class="kv-showcase-cell"
                title={name}
                onClick={() => openIconInExplorer(name)}
              >
                <Comp size={26} strokeWidth={2} />
              </button>
            )}
          </For>
        </div>

        <a
          href="/icons"
          class="kv-explore-link"
          onClick={(e: MouseEvent) => {
            e.preventDefault();
            navigatePage('icons');
          }}
        >
          <span>Explore all {iconCountLabel()} icons</span>
          <ArrowUpRight size={16} strokeWidth={2} />
        </a>
      </section>

      {/* ফিচার কার্ড */}
      <section class="kv-features">
        <For each={FEATURES}>
          {({ Icon, title, desc }) => (
            <div class="kv-card">
              <span class="kv-feature-icon">
                <Icon size={20} strokeWidth={2} />
              </span>
              <div class="kv-card-title">{title}</div>
              <p class="kv-card-desc">{desc}</p>
            </div>
          )}
        </For>
      </section>

      {/* ফ্রেমওয়ার্ক কার্ড */}
      <section class="kv-section">
        <div class="kv-section-head">
          <h2 class="kv-h2">One icon set. Every framework.</h2>
          <p class="mu" style="margin-top: 12px;">
            Pick your stack and install in seconds.
          </p>
        </div>

        <div class="kv-fw-grid">
          <For each={FRAMEWORKS}>
            {(fw) => (
              <button
                type="button"
                class="kv-fw-card"
                onClick={() => {
                  setSelectedFw(fw.id);
                  navigatePage('docs');
                }}
              >
                <div class="kv-fw-top">
                  <b>{fw.name}</b>
                  <span class="mu" style="font-size: 11px;">
                    {fw.group}
                  </span>
                </div>
                <div class="mono mu" style="font-size: 12px; margin-top: 12px;">
                  {fw.pkg}
                </div>
              </button>
            )}
          </For>
        </div>
      </section>

      {/* কুইক স্টার্ট সেকশন */}
      <section class="kv-quickstart">
        <div>
          <h2 class="kv-h2">Up and running in a minute.</h2>
          <p class="mu" style="margin-top: 16px; line-height: 1.65;">
            Install the package for your framework, import an icon and ship. Everything is typed,
            tree-shakeable and themeable.
          </p>

          <div class="kv-chips">
            <For each={FRAMEWORKS}>
              {(fw) => (
                <button
                  type="button"
                  class={`kv-chip ${selectedFw() === fw.id ? 'on' : ''}`}
                  onClick={() => setSelectedFw(fw.id)}
                >
                  {fw.name}
                </button>
              )}
            </For>
          </div>
        </div>

        <div class="kv-code-stack">
          <CodeBlock code={() => getInstallAll()} />
          <CodeBlock code={() => getUsageSnippet('home')} />
        </div>
      </section>

      {/* CTA ব্যানার */}
      <section class="kv-cta">
        <h2 class="kv-h2">Find the icon you need.</h2>
        <p style="margin-top: 12px; opacity: 0.9;">
          Search the full library, preview it on the pixel grid and copy the code.
        </p>

        <div class="kv-cta-actions">
          <a
            href="/icons"
            class="kv-btn kv-btn-lg kv-cta-white"
            onClick={(e: MouseEvent) => {
              e.preventDefault();
              navigatePage('icons');
            }}
          >
            Browse icons
          </a>
          <a
            href="/docs"
            class="kv-btn kv-btn-lg kv-cta-outline"
            onClick={(e: MouseEvent) => {
              e.preventDefault();
              navigatePage('docs');
            }}
          >
            Read the docs
          </a>
        </div>
      </section>
    </div>
  );
}