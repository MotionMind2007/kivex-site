import { mount, state } from 'levelojs';
import { NAV_PAGES } from '../../data/frameworks';
import { activePage, navigatePage } from '../../service/pageService';
import github from "../../assets/github.svg";
import './Header.css';

export interface HeaderProps {
    selectedFw?: string;
    onFrameworkChange?: (fwId: string) => void;
}

export function Header() {
    const [version, setVersion] = state<string>('');

    mount(async () => {
        try {
            const res = await fetch('https://registry.npmjs.org/kivex-icons/latest');
            if (!res.ok) return;
            const data = await res.json();
            if (data?.version) {
                setVersion(`v${data.version}`);
            }
        } catch {

        }
    });

    return (
        <header class="kv-hdr">
            <div class="kv-hdr-inner">
                <a
                    href="/"
                    class="kv-brand"
                    onClick={(e: MouseEvent) => {
                        e.preventDefault();
                        navigatePage('home');
                    }}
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
                            onClick={(e: MouseEvent) => {
                                e.preventDefault();
                                navigatePage(item.id);
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {() => version() && <span class="mono mu kv-version">{version()}</span>}

                <a
                    href="https://github.com/MotionMind2007/Kivex-Icons"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="kv-btn"
                >
                    <img class="kv-github" src={github} />
                    <span class="kv-gh-text">GitHub</span>
                </a>
            </div>
        </header>
    );
}