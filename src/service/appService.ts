import { state } from 'levelojs';
import { FRAMEWORKS } from '../data/frameworks';

export const [selectedFw, setSelectedFw] = state<string>('levelo');
export const [toastMsg, setToastMsg] = state<string>('');

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function showToast(msg = 'Copied') {
  setToastMsg(msg);
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => setToastMsg(''), 1400);
}

export function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast('Copied'),
      () => showToast('Copy failed')
    );
  }
}

export function getActiveFramework() {
  return FRAMEWORKS.find((f) => f.id === selectedFw()) || FRAMEWORKS[5];
}

export function getInstallAll(fw = getActiveFramework()) {
  if (fw.manager === 'pub') return `flutter pub add ${fw.pkg}`;
  return `npm install ${fw.pkg}\npnpm add ${fw.pkg}\nyarn add ${fw.pkg}\nbun add ${fw.pkg}`;
}

export function getUsageSnippet(iconName: string, fw = getActiveFramework(), size = 24, strokeWidth = 2) {
  const safeName = (iconName || 'home').trim();
  const pascal = safeName
    .split('-')
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join('') || 'Home';

  if (fw.id === 'core') {
    return `<i data-kivex="${iconName}" data-size="${size}" data-stroke-width="${strokeWidth}"></i>\n\n<script type="module">\n  import { replaceKivexIcons } from 'kivex-icons';\n  replaceKivexIcons();\n</script>`;
  }
  if (fw.id === 'flutter') {
    const camel = iconName.replace(/-./g, (m) => m[1].toUpperCase());
    return `import 'package:kivex_flutter/kivex_flutter.dart';\n\nKivexIcon.${camel}(size: ${size}, strokeWidth: ${strokeWidth})`;
  }
  if (fw.id === 'vue') {
    return `<script setup>\nimport { ${pascal} } from 'kivex-vue';\n</script>\n\n<template>\n  <${pascal} :size="${size}" :stroke-width="${strokeWidth}" />\n</template>`;
  }
  if (fw.id === 'svelte') {
    return `<script>\n  import { ${pascal} } from 'kivex-svelte';\n</script>\n\n<${pascal} size={${size}} strokeWidth={${strokeWidth}} />`;
  }
  return `import { ${pascal} } from '${fw.pkg}';\n\n<${pascal} size={${size}} strokeWidth={${strokeWidth}} />`;
}