import { ArrowUpRight, DraftBook, Code, Copy, Layers, Sparkles } from 'kivex-levelo';
import { For, head, state } from 'levelojs';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { FRAMEWORKS } from '../../data/frameworks';
import {
  copyText,
  getActiveFramework,
  getInstallAll,
  getUsageSnippet,
  selectedFw,
  setSelectedFw,
} from '../../service/appService';
import { allIcons } from '../../service/iconStore';
import { navigatePage } from '../../service/pageService';
import './Docs.css';

interface PropRow {
  prop: string;
  type: string;
  defaultVal: string;
  desc: string;
}

const PROP_ROWS: PropRow[] = [
  {
    prop: 'size',
    type: 'number',
    defaultVal: '24',
    desc: 'Sets both width and height in pixels on a 24x24 grid.',
  },
  {
    prop: 'strokeWidth',
    type: 'number',
    defaultVal: '2',
    desc: 'Controls SVG stroke thickness across paths and shapes.',
  },
  {
    prop: 'color',
    type: 'string',
    defaultVal: 'currentColor',
    desc: 'Inherits text color by default or accepts any CSS color value.',
  },
  {
    prop: 'class',
    type: 'string',
    defaultVal: '""',
    desc: 'Attaches custom CSS classes to the rendered icon element.',
  },
];

const NAMING_EXAMPLES = [
  {
    kebab: 'arrow-up-left',
    pascal: 'ArrowUpLeft',
    camel: 'arrowUpLeft',
    flutter: 'KivexIcons.arrowUpLeft',
  },
  {
    kebab: 'shield-check',
    pascal: 'ShieldCheck',
    camel: 'shieldCheck',
    flutter: 'KivexIcons.shieldCheck',
  },
  {
    kebab: 'video-camera',
    pascal: 'VideoCamera',
    camel: 'videoCamera',
    flutter: 'KivexIcons.videoCamera',
  },
];

export function Docs() {
  const [sampleIcon, setSampleIcon] = state<string>('home');

  head({
    title: 'Documentation — Kivex Icons',
    description:
      'Learn how to install, customize, and integrate Kivex Icons into web, desktop, and mobile projects.',
  });

  const activeFw = () => getActiveFramework();
  const totalIconsLabel = () => {
    const count = allIcons().length;
    return count > 0 ? `${count}+ icons` : '600+ icons';
  };

  return (
    <div class="kv-docs-page">
      <div class="kv-docs-hero">
        <div>
          <span class="kv-docs-badge">
            <DraftBook size={14} strokeWidth={2} />
            <span>Documentation</span>
          </span>
          <h1 class="kv-docs-title">Getting Started with Kivex</h1>
          <p class="mu kv-docs-sub">
            Clean SVG icons across {totalIconsLabel()} and 8 packages. Pick your framework to see
            live install commands and component usage.
          </p>
        </div>

        <div class="kv-docs-top-actions">
          <button
            type="button"
            class="kv-btn kv-btn-primary"
            onClick={() => navigatePage('icons')}
          >
            <span>Browse icons</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </button>
          <button
            type="button"
            class="kv-btn"
            onClick={() => navigatePage('packages')}
          >
            <Layers size={16} strokeWidth={2} />
            <span>Packages</span>
          </button>
        </div>
      </div>

      {/* ফ্রেমওয়ার্ক সিলেক্টর */}
      <div class="kv-docs-panel">
        <div class="kv-docs-panel-head">
          <div>
            <h2 class="kv-docs-h2">1. Choose your framework</h2>
            <p class="mu kv-docs-desc">
              Active package: <span class="mono">{activeFw().pkg}</span> ({activeFw().group})
            </p>
          </div>
        </div>

        <div class="kv-docs-fw-list">
          <For each={FRAMEWORKS}>
            {(fw) => (
              <button
                type="button"
                class={`kv-docs-fw-pill ${selectedFw() === fw.id ? 'on' : ''}`}
                onClick={() => setSelectedFw(fw.id)}
              >
                {fw.name}
              </button>
            )}
          </For>
        </div>
      </div>

      {/* ইনস্টল ও ইউসেজ */}
      <div class="kv-docs-grid-2">
        <section class="kv-docs-panel">
          <div class="kv-docs-sec-head">
            <span class="kv-docs-sec-icon">
              <Sparkles size={17} strokeWidth={2} />
            </span>
            <div>
              <h2 class="kv-docs-h2">2. Install</h2>
              <p class="mu kv-docs-desc">Install the package for {activeFw().name}.</p>
            </div>
          </div>

          <CodeBlock code={() => getInstallAll(activeFw())} />
        </section>

        <section class="kv-docs-panel">
          <div class="kv-docs-sec-head">
            <span class="kv-docs-sec-icon">
              <Code size={17} strokeWidth={2} />
            </span>
            <div class="kv-docs-sample-row">
              <div>
                <h2 class="kv-docs-h2">3. Usage</h2>
                <p class="mu kv-docs-desc">Sample icon: <span class="mono">{sampleIcon()}</span></p>
              </div>
              <div class="kv-docs-sample-pills">
                <For each={['home', 'search', 'zap']}>
                  {(name) => (
                    <button
                      type="button"
                      class={`kv-docs-mini-btn mono ${sampleIcon() === name ? 'on' : ''}`}
                      onClick={() => setSampleIcon(name)}
                    >
                      {name}
                    </button>
                  )}
                </For>
              </div>
            </div>
          </div>

          <CodeBlock code={() => getUsageSnippet(sampleIcon(), activeFw(), 24, 2)} />
        </section>
      </div>

      {/* প্রপস টেবিল */}
      <section class="kv-docs-panel">
        <h2 class="kv-docs-h2">Props & Customization</h2>
        <p class="mu kv-docs-desc">
          Standard props supported across component packages for consistent sizing and styling.
        </p>

        <div class="kv-docs-table-wrap">
          <table class="kv-docs-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <For each={PROP_ROWS}>
                {(row) => (
                  <tr>
                    <td class="mono kv-prop-name">{row.prop}</td>
                    <td class="mono mu">{row.type}</td>
                    <td class="mono">{row.defaultVal}</td>
                    <td>{row.desc}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
      </section>

      {/* নেমিং কনভেনশন */}
      <section class="kv-docs-panel">
        <h2 class="kv-docs-h2">Naming Convention</h2>
        <p class="mu kv-docs-desc">
          Icon metadata uses <span class="mono">kebab-case</span>, mapped automatically to each
          target ecosystem.
        </p>

        <div class="kv-docs-naming-grid">
          <For each={NAMING_EXAMPLES}>
            {(item) => (
              <div class="kv-docs-naming-card">
                <div class="kv-docs-naming-top">
                  <span class="mono kv-naming-kebab">{item.kebab}</span>
                  <button
                    type="button"
                    class="kv-docs-copy-chip"
                    onClick={() => copyText(item.pascal)}
                  >
                    <Copy size={12} strokeWidth={2} />
                    <span>{item.pascal}</span>
                  </button>
                </div>
                <div class="kv-docs-naming-meta mono mu">
                  <span>Component: {item.pascal}</span>
                  <span>Flutter: {item.flutter}</span>
                </div>
              </div>
            )}
          </For>
        </div>
      </section>
    </div>
  );
}