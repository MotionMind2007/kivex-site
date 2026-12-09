import { mount, Page, Pages } from 'levelojs';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { Toast } from './components/Toast/Toast';
import { iconsReady, initKivexIcons } from './service/iconStore';
import { Home } from './pages/Home/Home';
import { Icons } from './pages/Icons/Icons';
import { Docs } from './pages/Docs/Docs';
import { Packages } from './pages/Packages/Packages';
import { About } from './pages/About/About';

export function App() {
  mount(() => {
    initKivexIcons();
  });

  return (
    <div class="kv-app">
      <div class={`kv-boot-loader ${iconsReady() ? 'hide' : ''}`}>
        <span class="kv-logo">
          <img src="/kivex.svg" alt="Kivex Logo" class="kv-logo-img" />
        </span>
        <div class="kv-boot-spinner"></div>
        <span class="mu" style="font-size: 13px;">
          Loading Kivex Icons...
        </span>
      </div>

      <Header />
      <main class="kv-main">
        <Pages>
          <Page path="/" component={Home} />
          <Page path="/icons" component={Icons} />
          <Page path="/docs" component={Docs} />
          <Page path="/packages" component={Packages} />
          <Page path="/about" component={About} />
        </Pages>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}