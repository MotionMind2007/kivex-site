import { ArrowUpRight } from 'kivex-levelo';
import { FRAMEWORKS, NAV_PAGES } from '../../data/frameworks';
import { setSelectedFw } from '../../service/appService';
import { navigatePage } from '../../service/pageService';
import './Footer.css';
import { allIcons } from '../../service/iconStore';

function formatLiveIconCount(count: number): string {
  if (count <= 0) return '600+';
  const rounded = Math.floor(count / 10) * 10;
  return `${rounded > 0 ? rounded : count}+`;
}

export function Footer() {
  const webPackages = FRAMEWORKS.filter((fw) => fw.group === 'Web');
  const iconCountLabel = () => formatLiveIconCount(allIcons().length);

  return (
    <footer class="kv-footer">
      <div class="kv-footer-inner">
        <div class="kv-footer-grid">
          {/* ব্র্যান্ড ও পরিচিতি */}
          <div>
            <a
              href="/"
              class="kv-footer-brand"
              onClick={(e: MouseEvent) => {
                e.preventDefault();
                navigatePage('home');
              }}
            >
              <span class="kv-logo">
                <img src="/kivex.svg" alt="Kivex Logo" class="kv-logo-img" />
              </span>
              <span>Kivex Icons</span>
            </a>

            <p class="kv-footer-desc">
              Kinetic Vector Exchange — an open-source collection of {iconCountLabel()} lightweight,
              pixel-perfect SVG icons crafted on a 24px grid for web, mobile, and desktop.
            </p>

            <div class="kv-footer-badges">
              <span class="kv-footer-badge mono">MIT License</span>
              <span class="kv-footer-badge mono">24 x 24 Grid</span>
            </div>
          </div>

          {/* নেভিগেশন */}
          <div>
            <h3 class="kv-footer-col-title">Navigation</h3>
            <ul class="kv-footer-list">
              <li>
                <a
                  href="/"
                  class="kv-footer-link"
                  onClick={(e: MouseEvent) => {
                    e.preventDefault();
                    navigatePage('home');
                  }}
                >
                  Home
                </a>
              </li>
              {NAV_PAGES.map((item) => (
                <li>
                  <a
                    href={`/${item.id}`}
                    class="kv-footer-link"
                    onClick={(e: MouseEvent) => {
                      e.preventDefault();
                      navigatePage(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ফ্রেমওয়ার্ক প্যাকেজ */}
          <div>
            <h3 class="kv-footer-col-title">Packages</h3>
            <ul class="kv-footer-list">
              {webPackages.map((fw) => (
                <li>
                  <button
                    type="button"
                    class="kv-footer-link"
                    onClick={() => {
                      setSelectedFw(fw.id);
                      navigatePage('docs');
                    }}
                  >
                    <span>{fw.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* রিসোর্স ও কমিউনিটি */}
          <div>
            <h3 class="kv-footer-col-title">Resources</h3>
            <ul class="kv-footer-list">
              <li>
                <a
                  href="https://github.com/MotionMind2007/Kivex-Icons"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="kv-footer-link"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/MotionMind2007/Kivex-Icons/issues/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="kv-footer-link"
                >
                  <span>Request an Icon</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/kivex-icons"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="kv-footer-link"
                >
                  <span>npm Registry</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* বটম বার */}
        <div class="kv-footer-bottom">
          <span>© 2026 Kivex Icons. Released under the MIT License.</span>
          <div class="kv-footer-bottom-links">
            <span>Built by Motion Mind X</span>
          </div>
        </div>
      </div>
    </footer>
  );
}