import { ArrowUpRight, Copy, Layers, Package } from 'kivex-levelo';
import { For, head, state } from 'levelojs';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { FRAMEWORKS } from '../../data/frameworks';
import {
    copyText,
    getInstallAll,
} from '../../service/appService';
import { navigatePage } from '../../service/pageService';
import './Packages.css';

const GROUPS = ['all', 'web', 'mobile'];

export function Packages() {
    const [activeGroup, setActiveGroup] = state<string>('all');

    head({
        title: 'Packages — Kivex Icons',
        description:
            'Install and use Kivex Icons across Levelo JS, React, Vue, Svelte, Solid, Core JS, React Native, and Flutter.',
    });

    const getFilteredPackages = () => {
        const grp = activeGroup();
        if (grp === 'all') return FRAMEWORKS;
        return FRAMEWORKS.filter((fw) => fw.group.toLowerCase() === grp);
    };

    return (
        <div class="kv-pkg-page">
            <div class="kv-pkg-head">
                <div>
                    <span class="kv-pkg-eyebrow">
                        <Package size={14} strokeWidth={2} />
                        <span>8 Official Packages</span>
                    </span>
                    <h1 class="kv-pkg-title">Packages</h1>
                    <p class="mu kv-pkg-sub">
                        One unified icon set across JavaScript, web frameworks, React Native, and Flutter.
                    </p>
                </div>

                <div class="kv-pkg-filters">
                    <For each={GROUPS}>
                        {(grp) => (
                            <button
                                type="button"
                                class={`kv-pkg-filter-btn ${activeGroup() === grp ? 'on' : ''}`}
                                onClick={() => setActiveGroup(grp)}
                            >
                                {grp}
                            </button>
                        )}
                    </For>
                </div>
            </div>

            <div class="kv-pkg-grid">
                <For each={getFilteredPackages()}>
                    {(fw) => (
                        <div class="kv-pkg-card">
                            <div class="kv-pkg-card-top">
                                <div class="kv-pkg-icon-box">
                                    <Layers size={18} strokeWidth={2} />
                                </div>
                                <span class="kv-pkg-group mono">{fw.group}</span>
                            </div>

                            <h2 class="kv-pkg-name">{fw.name}</h2>
                            <div class="kv-pkg-slug mono mu">{fw.pkg}</div>

                            <div class="kv-pkg-cmd-row">
                                <code class="kv-pkg-cmd">
                                    {fw.manager === 'pub' ? `flutter pub add ${fw.pkg}` : `npm install ${fw.pkg}`}
                                </code>
                                <button
                                    type="button"
                                    class="kv-pkg-copy-btn"
                                    aria-label={`Copy install command for ${fw.name}`}
                                    onClick={() =>
                                        copyText(
                                            fw.manager === 'pub' ? `flutter pub add ${fw.pkg}` : `npm install ${fw.pkg}`
                                        )
                                    }
                                >
                                    <Copy size={14} strokeWidth={2} />
                                </button>
                            </div>
                        </div>
                    )}
                </For>
            </div>

            <div class="kv-pkg-all-install">
                <div class="kv-pkg-all-head">
                    <div>
                        <h2 class="kv-pkg-all-title">Quick Install</h2>
                        <p class="mu kv-pkg-all-desc">
                            Select a package card above or copy the commands below to get started.
                        </p>
                    </div>
                    <button
                        type="button"
                        class="kv-btn"
                        onClick={() => navigatePage('icons')}
                    >
                        <span>Browse icons</span>
                        <ArrowUpRight size={16} strokeWidth={2} />
                    </button>
                </div>

                <CodeBlock code={() => getInstallAll()} />
            </div>
        </div>
    );
}