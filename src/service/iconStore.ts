import { state } from 'levelojs';

const ICONS_JSON_URL =
  'https://raw.githubusercontent.com/MotionMind2007/Kivex-Icons/main/icons.json';
const CDN_MODULE_URL = 'https://cdn.jsdelivr.net/npm/kivex-icons/dist/index.js';

export interface IconEntry {
  name: string;
  pascalName: string;
  category: string;
  tags: string[];
  version?: string;
  author?: string;
}

export const [allIcons, setAllIcons] = state<IconEntry[]>([]);
export const [iconSvgMap, setIconSvgMap] = state<Record<string, string>>({});
export const [iconsReady, setIconsReady] = state<boolean>(false);

let initPromise: Promise<void> | null = null;

function toPascalCase(name: string): string {
  return name
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

export function normalizeKivexSvg(rawSvg: string): string {
  if (!rawSvg || !rawSvg.includes('<svg')) return '';

  let fixed = rawSvg.replace(/<rect\b([^>]*?)\/?>/gi, (_full, attrs: string) => {
    const hasWidth = /\bwidth\s*=/i.test(attrs);
    const hasHeight = /\bheight\s*=/i.test(attrs);
    let nextAttrs = attrs.trim();

    if (!hasWidth) {
      nextAttrs += ' width="2"';
    }
    if (!hasHeight) {
      nextAttrs += ' height="2"';
    }

    return `<rect ${nextAttrs} />`;
  });

  fixed = fixed.replace(/(<(?!svg\b)[a-zA-Z0-9:-]+\b[^>]*?)\sstroke-width="[^"]*"/gi, '$1');

  fixed = fixed.replace(/<svg\b([^>]*)>/i, (_full, svgAttrs: string) => {
    let attrs = svgAttrs;
    if (!/\bviewBox\s*=/i.test(attrs)) {
      attrs += ' viewBox="0 0 24 24"';
    }
    if (!/\bfill\s*=/i.test(attrs)) {
      attrs += ' fill="none"';
    }
    if (!/\bstroke\s*=/i.test(attrs)) {
      attrs += ' stroke="currentColor"';
    }
    return `<svg${attrs}>`;
  });

  return fixed;
}

export function initKivexIcons(): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const [jsonRes, cdnMod] = await Promise.all([
        fetch(ICONS_JSON_URL),
        import(/* @vite-ignore */ CDN_MODULE_URL),
      ]);

      const getStringFn = cdnMod?.getKivexIconString;
      const svgMap: Record<string, string> = {};
      const entries: IconEntry[] = [];

      if (jsonRes.ok) {
        const data = await jsonRes.json();
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          for (const [name, meta] of Object.entries<any>(data)) {
            const pascalName = toPascalCase(name);
            const tags: string[] = Array.isArray(meta?.tags) ? meta.tags.map(String) : [];
            const category = meta?.category ? String(meta.category) : tags[0] || 'general';

            entries.push({
              name,
              pascalName,
              category,
              tags,
              version: meta?.version ? String(meta.version) : undefined,
              author: meta?.author ? String(meta.author) : undefined,
            });

            const iconNode = cdnMod?.[pascalName];
            if (iconNode && typeof getStringFn === 'function') {
              const svgStr = getStringFn(iconNode, { size: 24, color: 'currentColor' });
              const normalized = normalizeKivexSvg(svgStr);
              if (normalized) {
                svgMap[name] = normalized;
              }
            }
          }
        }
      }

      if (cdnMod && typeof getStringFn === 'function') {
        const knownPascals = new Set(entries.map((e) => e.pascalName));
        for (const [exportName, exportVal] of Object.entries(cdnMod)) {
          if (
            exportName === 'default' ||
            exportName === 'buildKivexIcon' ||
            exportName === 'replaceKivexIcons' ||
            exportName === 'getKivexIconString' ||
            knownPascals.has(exportName)
          ) {
            continue;
          }
          if (Array.isArray(exportVal) || (exportVal && typeof exportVal === 'object')) {
            try {
              const svgStr = getStringFn(exportVal, { size: 24, color: 'currentColor' });
              const normalized = normalizeKivexSvg(svgStr);
              if (normalized) {
                const kebab = exportName
                  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
                  .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
                  .toLowerCase();
                entries.push({
                  name: kebab,
                  pascalName: exportName,
                  category: 'general',
                  tags: [kebab],
                });
                svgMap[kebab] = normalized;
              }
            } catch {
              // নন-আইকন এক্সপোর্ট হলে স্কিপ করবে
            }
          }
        }
      }

      setAllIcons(entries);
      setIconSvgMap(svgMap);
    } catch {
      // নেটওয়ার্ক সমস্যা হলেও অ্যাপ আটকে থাকবে না
    } finally {
      setIconsReady(true);
    }
  })();

  return initPromise;
}