import {
  ArrowUpRight,
  Briefcase,
  Code,
  Compass,
  Globe,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'kivex-levelo';
import { For, head } from 'levelojs';
import { FRAMEWORKS } from '../../data/frameworks';
import { allIcons } from '../../service/iconStore';
import { navigatePage } from '../../service/pageService';
import './About.css';

interface PrincipleItem {
  title: string;
  desc: string;
}

interface RoadmapMilestone {
  phase: string;
  title: string;
  status: string;
  desc: string;
}

interface HighlightMetric {
  value: string;
  label: string;
  note: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    title: 'Pixel-Perfect Geometry',
    desc: 'Every Kivex Icons glyph is crafted on a consistent 24x24 grid with balanced optical weight and crisp alignment.',
  },
  {
    title: 'Lightweight by Design',
    desc: 'Clean paths, minimal markup, and zero bloated runtime dependencies so bundles stay fast across web and mobile.',
  },
  {
    title: 'Customizable Everywhere',
    desc: 'Adjust size, stroke width, and color effortlessly while preserving proportions across light and dark interfaces.',
  },
  {
    title: 'Built for Every Platform',
    desc: 'One cohesive icon system supporting Core JS, React, Vue, Svelte, Solid, Levelo JS, React Native, and Flutter.',
  },
  {
    title: 'Static & CDN-Friendly',
    desc: 'Metadata and SVG assets can be served cleanly over static hosting and CDNs without server bottlenecks.',
  },
  {
    title: 'Developer-First Ergonomics',
    desc: 'Predictable naming conventions, instant copy snippets, and direct workflows from exploration to production.',
  },
];

const ROADMAP: RoadmapMilestone[] = [
  {
    phase: 'Foundation',
    title: 'Core SVG Set & Grid Standards',
    status: 'Active',
    desc: 'Establishing 600+ standardized stroke icons across interface, navigation, media, development, security, and commerce.',
  },
  {
    phase: 'Ecosystem',
    title: 'Multi-Framework Wrappers',
    status: 'In Progress',
    desc: 'Shipping idiomatic packages for Levelo JS, React, Vue, Svelte, Solid, React Native, and Flutter.',
  },
  {
    phase: 'Explorer & Docs',
    title: 'Interactive Web Portal & Guides',
    status: 'Current',
    desc: 'Live search, stroke/size/color controls, package directory, and copy-ready framework snippets.',
  },
  {
    phase: 'Next Horizon',
    title: 'Official Releases, CLI & Icon Packs',
    status: 'Planned',
    desc: 'Versioned releases, automated icon auditing, and expanded domain-specific packs under Motion Mind X.',
  },
];

const ECOSYSTEM_NOTES = [
  {
    title: 'Motion Mind X Ecosystem',
    desc: 'Kivex Icons operates under the Motion Mind X umbrella—focused on high-velocity engineering, modern UI tooling, and next-generation software craft.',
  },
  {
    title: 'Cross-Language & Framework Vision',
    desc: 'Designed with clean primitives and predictable APIs so teams moving across web frameworks, mobile SDKs, or custom runtimes feel right at home.',
  },
  {
    title: 'No Heavy Backend Required',
    desc: 'Everything in the explorer works directly with lightweight icon manifests and SVG definitions for instant responsiveness.',
  },
];

export function About() {
  head({
    title: 'About — Kivex Icons',
    description:
      'Learn about Kivex Icons by Motion Mind X — a lightweight, pixel-perfect and customizable icon library built for every platform.',
  });

  const iconCountText = () => {
    const count = allIcons().length;
    return count > 0 ? `${count}+` : '600+';
  };

  const metrics = (): HighlightMetric[] => [
    {
      value: iconCountText(),
      label: 'Kivex Icons',
      note: 'Scalable stroke vector set',
    },
    {
      value: `${FRAMEWORKS.length}`,
      label: 'Official Packages',
      note: 'Every Platform targets',
    },
    {
      value: '24x24',
      label: 'Base Grid',
      note: 'Uniform viewBox & stroke scale',
    },
    {
      value: '0 ms',
      label: 'Server Overhead',
      note: 'Static & CDN delivery',
    },
  ];

  return (
    <div class="kv-about-page">
      {/* হিরো সেকশন + /kivex.svg লোগো */}
      <section class="kv-about-hero">
        <div class="kv-about-hero-top">
          <div class="kv-about-brand-lockup">
            <img
              src="/kivex.svg"
              alt="Kivex Icons Logo"
              class="kv-about-logo-img"
            />
            <div>
              <span class="kv-about-badge">
                <Compass size={13} strokeWidth={2} />
                <span>Kivex Icons · By Motion Mind X</span>
              </span>
              <div class="kv-about-brand-sub mono mu">
                kivex-icons · Motion Mind X
              </div>
            </div>
          </div>
        </div>

        <h1 class="kv-about-title">
          A lightweight, pixel-perfect and customizable icon library built for every platform.
        </h1>

        <p class="mu kv-about-sub">
          <strong>Kivex Icons</strong> is an icon library developed under <strong>Motion Mind X</strong>,
          created to give developers and designers crisp, consistent vector icons across web,
          mobile, and modern JavaScript ecosystems—without visual clutter or heavy setup.
        </p>

        <div class="kv-about-actions">
          <button
            type="button"
            class="kv-btn kv-btn-primary"
            onClick={() => navigatePage('icons')}
          >
            <span>Explore Kivex Icons</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </button>

          <button
            type="button"
            class="kv-btn"
            onClick={() => navigatePage('packages')}
          >
            <Package size={16} strokeWidth={2} />
            <span>View Packages</span>
          </button>

          <button
            type="button"
            class="kv-btn"
            onClick={() => navigatePage('docs')}
          >
            <Code size={16} strokeWidth={2} />
            <span>Read Docs</span>
          </button>
        </div>
      </section>

      {/* মেট্রিক্স / হাইলাইট গ্রিড */}
      <section class="kv-about-stats">
        <For each={metrics()}>
          {(stat) => (
            <div class="kv-about-stat-card">
              <span class="kv-about-stat-val mono">{stat.value}</span>
              <span class="kv-about-stat-label">{stat.label}</span>
              <span class="mu kv-about-stat-note">{stat.note}</span>
            </div>
          )}
        </For>
      </section>

      {/* Motion Mind X ও মিশন সেকশন */}
      <section class="kv-about-section">
        <div class="kv-about-sec-head">
          <span class="kv-about-sec-icon">
            <Briefcase size={18} strokeWidth={2} />
          </span>
          <div>
            <h2 class="kv-about-h2">Under Motion Mind X</h2>
            <p class="mu kv-about-desc">
              How Kivex Icons fits into the broader Motion Mind X engineering direction.
            </p>
          </div>
        </div>

        <div class="kv-about-mission-box">
          <p class="kv-about-mission-text">
            Kivex Icons is built under <strong>Motion Mind X</strong> with a clear focus on speed,
            precision, and pragmatic tooling. Rather than locking icons behind complex pipelines or
            proprietary design suites, Kivex Icons aims to keep vector assets clean, inspectable,
            and ready to drop into real applications immediately.
          </p>
        </div>

        <div class="kv-about-grid-3">
          <For each={ECOSYSTEM_NOTES}>
            {(note) => (
              <div class="kv-about-card">
                <div class="kv-about-card-top">
                  <Globe size={16} strokeWidth={2} class="kv-about-card-icon" />
                  <h3 class="kv-about-card-title">{note.title}</h3>
                </div>
                <p class="mu kv-about-card-desc">{note.desc}</p>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* মূল নীতিমালা */}
      <section class="kv-about-section">
        <div class="kv-about-sec-head">
          <span class="kv-about-sec-icon">
            <Sparkles size={18} strokeWidth={2} />
          </span>
          <div>
            <h2 class="kv-about-h2">Why Kivex Icons</h2>
            <p class="mu kv-about-desc">
              Core design and engineering standards behind every icon in the library.
            </p>
          </div>
        </div>

        <div class="kv-about-grid">
          <For each={PRINCIPLES}>
            {(item) => (
              <div class="kv-about-card">
                <div class="kv-about-card-top">
                  <ShieldCheck size={16} strokeWidth={2} class="kv-about-card-icon" />
                  <h3 class="kv-about-card-title">{item.title}</h3>
                </div>
                <p class="mu kv-about-card-desc">{item.desc}</p>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* সাপোর্টেড প্ল্যাটফর্ম ও প্যাকেজ লিস্ট */}
      <section class="kv-about-section">
        <div class="kv-about-sec-head">
          <span class="kv-about-sec-icon">
            <Layers size={18} strokeWidth={2} />
          </span>
          <div>
            <h2 class="kv-about-h2">Supported Packages & Platforms</h2>
            <p class="mu kv-about-desc">
              Consistent icon components across web frameworks, vanilla JS, and mobile platforms.
            </p>
          </div>
        </div>

        <div class="kv-about-pkg-list">
          <For each={FRAMEWORKS}>
            {(fw) => (
              <div class="kv-about-pkg-item">
                <div>
                  <div class="kv-about-pkg-name">{fw.name}</div>
                  <div class="mono mu kv-about-pkg-slug">{fw.pkg}</div>
                </div>
                <span class="kv-about-pkg-badge mono">{fw.group}</span>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* রোডম্যাপ / ডিরেকশন */}
      <section class="kv-about-section">
        <div class="kv-about-sec-head">
          <span class="kv-about-sec-icon">
            <Terminal size={18} strokeWidth={2} />
          </span>
          <div>
            <h2 class="kv-about-h2">Build & Evolution</h2>
            <p class="mu kv-about-desc">
              How Kivex Icons is growing from core assets to full multi-platform maturity.
            </p>
          </div>
        </div>

        <div class="kv-about-roadmap">
          <For each={ROADMAP}>
            {(step) => (
              <div class="kv-about-step-card">
                <div class="kv-about-step-head">
                  <span class="kv-about-step-phase mono">{step.phase}</span>
                  <span class="kv-about-step-status mono">{step.status}</span>
                </div>
                <h3 class="kv-about-card-title">{step.title}</h3>
                <p class="mu kv-about-card-desc">{step.desc}</p>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* ফুটার কলআউট */}
      <section class="kv-about-footer-cta">
        <div class="kv-about-footer-left">
          <img
            src="/kivex.svg"
            alt="Kivex Icons"
            class="kv-about-mini-logo"
          />
          <div>
            <div class="kv-about-footer-title">Kivex Icons · Motion Mind X</div>
            <div class="mu kv-about-footer-sub">
              A lightweight, pixel-perfect and customizable icon library built for every platform.
            </div>
          </div>
        </div>

        <div class="kv-about-actions">
          <button
            type="button"
            class="kv-btn kv-btn-primary"
            onClick={() => navigatePage('icons')}
          >
            <Zap size={15} strokeWidth={2} />
            <span>Start Exploring</span>
          </button>
        </div>
      </section>
    </div>
  );
}