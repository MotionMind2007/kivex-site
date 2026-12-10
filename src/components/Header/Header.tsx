import { mount, state } from 'levelojs';
import { NAV_PAGES } from '../../data/frameworks';
import { activePage, navigatePage, type PageProps } from '../../service/pageService';
import github from '../../assets/github.svg';
import './Header.css';

export interface HeaderProps {
    selectedFw?: string;
    onFrameworkChange?: (fwId: string) => void;
}

export function Header() {
    const [version, setVersion] = state<string>('');
    const [menuOpen, setMenuOpen] = state<boolean>(false);

    mount(async () => {
        try {
            const res = await fetch('https://registry.npmjs.org/kivex-icons/latest');
            if (!res.ok) return;
            const data = await res.json();
            if (data?.version) {
                setVersion(`v${data.version}`);
            }
        } catch {
            // Keep header functional even if registry lookup fails
        }
    });

    const handleNavigate = (e: MouseEvent, page: PageProps) => {
        e.preventDefault();
        setMenuOpen(false);
        navigatePage(page);
    };

    return (
        <header class="kv-hdr">
            <div class="kv-hdr-inner">
                <a
                    href="/"
                    class="kv-brand"
                    onClick={(e: MouseEvent) => handleNavigate(e, 'home')}
                >
                    <span class="kv-logo">
                        <img src="/kivex.svg" alt="Kivex Logo" class="kv-logo-img" />
                    </span>
                    <span>Kivex</span>
                </a>

                <nav class="kv-nav" aria-label="Primary Navigation">
                    {NAV_PAGES.map((item) => (
                        <a
                            href={`/${item.id}`}
                            class={`kv-nv ${activePage() === item.id ? 'on' : ''}`}
                            onClick={(e: MouseEvent) => handleNavigate(e, item.id)}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div class="kv-hdr-actions">
                    {() =>
                        version() ? (
                            <span class="mono mu kv-version kv-version-in">{version()}</span>
                        ) : null
                    }

                    <a
                        href="https://github.com/MotionMind2007/Kivex-Icons"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="kv-btn kv-gh-btn"
                        aria-label="Kivex Icons on GitHub"
                    >
                        <img class="kv-github" src={github} alt="GitHub" />
                        <span class="kv-gh-text">GitHub</span>
                    </a>

                    <button
                        type="button"
                        class={`kv-menu-btn ${menuOpen() ? 'is-open' : ''}`}
                        aria-label={menuOpen() ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen()}
                        onClick={() => setMenuOpen(!menuOpen())}
                    >
                        <span class="kv-menu-lines" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                    </button>
                </div>
            </div>

            {() =>
                menuOpen() ? (
                    <div
                        class="kv-mobile-backdrop"
                        onClick={() => setMenuOpen(false)}
                    >
                        <nav
                            class="kv-mobile-drawer"
                            aria-label="Mobile Navigation"
                            onClick={(e: MouseEvent) => e.stopPropagation()}
                        >
                            <div class="kv-mobile-list">
                                {NAV_PAGES.map((item, idx) => (
                                    <a
                                        href={`/${item.id}`}
                                        class={`kv-mobile-link ${activePage() === item.id ? 'on' : ''}`}
                                        style={{ animationDelay: `${idx * 35}ms` }}
                                        onClick={(e: MouseEvent) => handleNavigate(e, item.id)}
                                    >
                                        <span>{item.label}</span>
                                        <span class="kv-mobile-arrow" aria-hidden="true">→</span>
                                    </a>
                                ))}
                            </div>

                            <div class="kv-mobile-meta">
                                {version() && (
                                    <div class="kv-mobile-row">
                                        <span class="mu">Latest Version</span>
                                        <span class="mono">{version()}</span>
                                    </div>
                                )}

                                <a
                                    href="https://github.com/MotionMind2007/Kivex-Icons"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="kv-btn kv-mobile-gh"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <img class="kv-github" src={github} alt="GitHub" />
                                    <span>View on GitHub</span>
                                </a>
                            </div>
                        </nav>
                    </div>
                ) : null
            }
        </header>
    );
}