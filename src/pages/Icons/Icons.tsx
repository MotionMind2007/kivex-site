import { ArrowLeft, Copy, Download, Search, X } from 'kivex-levelo';
import { mount, state, head } from 'levelojs';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { FRAMEWORKS } from '../../data/frameworks';
import {
  copyText,
  getInstallAll,
  getUsageSnippet,
  selectedFw,
  setSelectedFw,
  showToast,
} from '../../service/appService';
import {
  allIcons,
  IconEntry,
  iconsReady,
  iconSvgMap,
  normalizeKivexSvg,
} from '../../service/iconStore';
import { selectedIcon, setSelectedIcon } from '../../service/pageService';
import './Icons.css';

const FEATURED_CATEGORIES = [
  'all',
  'interface',
  'navigation',
  'communication',
  'media',
  'files',
  'development',
  'security',
  'commerce',
  'devices',
];

export interface IconsPageProps {
  params?: {
    name?: string;
  };
}

function getInitialIconFromUrl(routeParam?: string): string {
  if (routeParam) return routeParam;
  if (selectedIcon()) return selectedIcon();
  if (typeof window === 'undefined') return '';
  const queryName = new URLSearchParams(window.location.search).get('icon');
  if (queryName) return queryName;
  const parts = window.location.pathname.split('/').filter(Boolean);
  if (parts[0] === 'icons' && parts[1]) return parts[1];
  return '';
}

function applySvgAttrs(rawSvg: string, size: number, strokeWidth: number): string {
  const clean = normalizeKivexSvg(rawSvg);
  if (!clean) return '';
  return clean
    .replace(/\s(width|height)="[^"]*"/i, '')
    .replace(/\s(width|height)="[^"]*"/i, '')
    .replace(/\sstroke-width="[^"]*"/i, '')
    .replace(/<svg\b/i, `<svg width="${size}" height="${size}" stroke-width="${strokeWidth}"`);
}

function getPercent(val: number, min: number, max: number): number {
  if (max === min) return 0;
  return Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
}

function toPascal(kebab: string): string {
  return kebab
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

function toCamel(kebab: string): string {
  const pascal = toPascal(kebab);
  return pascal ? pascal[0].toLowerCase() + pascal.slice(1) : '';
}

function getFrameworkIconFormat(iconName: string, fwId: string): string {
  const pascal = toPascal(iconName);
  const camel = toCamel(iconName);

  switch (fwId) {
    case 'flutter':
      return `KivexIcons.${camel}`;
    case 'core':
      return iconName;
    case 'vue':
    case 'svelte':
    case 'react':
    case 'solid':
    case 'levelo':
    case 'react-native':
    default:
      return pascal;
  }
}

export function Icons(props: IconsPageProps = {}) {
  const [searchQuery, setSearchQuery] = state<string>('');
  const [activeCategory, setActiveCategory] = state<string>('all');
  const [iconSize, setIconSize] = state<number>(24);
  const [strokeWidth, setStrokeWidth] = state<number>(2);
  const [iconColor, setIconColor] = state<string>('');

  head({
    title: 'Explore Icons — Kivex Icons',
    description:
      'Browse, customize, and copy 600+ lightweight, pixel-perfect vector icons. Adjust size, stroke width, and color, and grab ready-to-use snippets for every platform.',
  });

  mount(() => {
    const initial = getInitialIconFromUrl(props.params?.name);
    if (initial) {
      setSelectedIcon(initial);
    }
  });

  const getFilteredIcons = (): IconEntry[] => {
    const q = searchQuery().trim().toLowerCase();
    const cat = activeCategory();
    return allIcons().filter((item) => {
      const matchesCat = cat === 'all' || item.category === cat || item.tags.includes(cat);
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  };

  const getStyledSvg = (name: string): string => {
    const raw = iconSvgMap()[name];
    if (!raw) return '';
    return applySvgAttrs(raw, iconSize(), strokeWidth());
  };

  const handleDownloadSvg = (name: string) => {
    const svg = getStyledSvg(name) || normalizeKivexSvg(iconSvgMap()[name] || '');
    if (!svg) {
      showToast('SVG not available');
      return;
    }
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${name}.svg`);
  };

  const activeName = () => selectedIcon() || props.params?.name || '';
  const activeEntry = () => allIcons().find((i) => i.name === activeName());

  return (
    <div class={`kv-icons-layout ${activeName() ? 'has-inspector' : ''}`}>
      <div class="kv-icons-main">
        <div class="kv-toolbar">
          <div class="kv-search-box">
            <span class="kv-search-icon">
              <Search size={16} strokeWidth={2} />
            </span>
            <input
              type="text"
              class="kv-search-input"
              placeholder={`Search ${allIcons().length || ''} icons...`}
              value={searchQuery()}
              onInput={(e: any) => setSearchQuery(e.target.value)}
            />
            {searchQuery() && (
              <button
                type="button"
                class="kv-search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
              >
                <X size={14} strokeWidth={2} />
              </button>
            )}
          </div>

          <div class="kv-controls">
            <label class="kv-control-item">
              <span class="mu">Size</span>
              <span class="mono">{iconSize()}px</span>
              <input
                type="range"
                class="kv-range"
                min="16"
                max="48"
                step="2"
                value={iconSize()}
                style={`--pct: ${getPercent(iconSize(), 16, 48)}%;`}
                onInput={(e: any) => setIconSize(Number(e.target.value))}
              />
            </label>

            <label class="kv-control-item">
              <span class="mu">Stroke</span>
              <span class="mono">{strokeWidth()}</span>
              <input
                type="range"
                class="kv-range"
                min="1"
                max="3"
                step="0.25"
                value={strokeWidth()}
                style={`--pct: ${getPercent(strokeWidth(), 1, 3)}%;`}
                onInput={(e: any) => setStrokeWidth(Number(e.target.value))}
              />
            </label>

            <label class="kv-control-item">
              <span class="mu">Color</span>
              <input
                type="color"
                class="kv-color-input"
                value={iconColor() || '#000000'}
                onInput={(e: any) => setIconColor(e.target.value)}
              />
            </label>
          </div>
        </div>

        <div class="kv-cats">
          {FEATURED_CATEGORIES.map((cat) => (
            <button
              type="button"
              class={`kv-cat-btn ${activeCategory() === cat ? 'on' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {!iconsReady() ? (
          <div class="kv-empty-state">
            <p style="margin: 0; font-weight: 500;">Preparing icon library...</p>
          </div>
        ) : getFilteredIcons().length > 0 ? (
          <div class="kv-icon-grid">
            {getFilteredIcons().map((item) => (
              <button
                type="button"
                class={`kv-icon-tile ${activeName() === item.name ? 'active' : ''}`}
                aria-label={item.name}
                onClick={() => setSelectedIcon(item.name)}
              >
                <span class="kv-hover-badge mono">{item.name}</span>
                <span
                  class="kv-icon-preview"
                  style={`color: ${iconColor() || 'var(--tx)'};`}
                >
                  <span
                    class="kv-icon-svg-wrap"
                    style={`width: ${iconSize()}px; height: ${iconSize()}px;`}
                    renderString={getStyledSvg(item.name) || ''}
                  ></span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div class="kv-empty-state">
            <p style="margin: 0; font-weight: 500;">No icons matched your filter.</p>
            <p class="mu" style="margin: 8px 0 0; font-size: 13px;">
              Try clearing your search query or switching categories.
            </p>
          </div>
        )}
      </div>

      {activeName() && (
        <aside class="kv-inspector" aria-label={`Icon details for ${activeName()}`}>
          <div class="kv-inspector-head">
            <div class="kv-inspector-title-wrap">
              <button
                type="button"
                class="kv-mobile-back-btn"
                aria-label="Back to icons"
                onClick={() => setSelectedIcon('')}
              >
                <ArrowLeft size={16} strokeWidth={2} />
              </button>
              <div class="kv-inspector-meta">
                <h2 class="kv-inspector-title mono">{activeName()}</h2>
                <div class="kv-inspector-cat">
                  {activeEntry()?.category || 'icon'}
                  {activeEntry()?.version ? ` · v${activeEntry()?.version}` : ''}
                </div>
              </div>
            </div>
            <button
              type="button"
              class="kv-close-btn"
              aria-label="Close inspector"
              onClick={() => setSelectedIcon('')}
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>

          <div class="kv-pixel-stage">
            <span
              class="kv-icon-svg-wrap"
              style={`width: 56px; height: 56px; color: ${iconColor() || 'var(--tx)'};`}
              renderString={applySvgAttrs(iconSvgMap()[activeName()] || '', 56, strokeWidth())}
            ></span>
          </div>

          <div class="kv-fw-name-bar">
            <span class="kv-fw-name-text mono">
              {getFrameworkIconFormat(activeName(), selectedFw())}
            </span>
            <button
              type="button"
              class="kv-fw-copy-btn"
              onClick={() => copyText(getFrameworkIconFormat(activeName(), selectedFw()))}
            >
              <Copy size={12} strokeWidth={2} />
            </button>
          </div>

          <div class="kv-inspector-actions">
            <button
              type="button"
              class="kv-btn"
              onClick={() => {
                const svg =
                  getStyledSvg(activeName()) || normalizeKivexSvg(iconSvgMap()[activeName()] || '');
                if (svg) copyText(svg);
                else showToast('SVG not available');
              }}
            >
              <Copy size={15} strokeWidth={2} />
              <span>Copy SVG</span>
            </button>

            <button
              type="button"
              class="kv-btn"
              onClick={() => handleDownloadSvg(activeName())}
            >
              <Download size={15} strokeWidth={2} />
              <span>Download</span>
            </button>
          </div>

          <div class="kv-cats" style="margin-bottom: 0;">
            {FRAMEWORKS.map((fw) => (
              <button
                type="button"
                class={`kv-cat-btn ${selectedFw() === fw.id ? 'on' : ''}`}
                onClick={() => setSelectedFw(fw.id)}
              >
                {fw.name}
              </button>
            ))}
          </div>

          <div class="kv-inspector-codes">
            <CodeBlock code={getInstallAll()} />
            <CodeBlock code={getUsageSnippet(activeName(), undefined, iconSize(), strokeWidth())} />
          </div>
        </aside>
      )}
    </div>
  );
}