/**
 * Application Bootstrap & Route Dispatcher
 */
import { state, subscribe, applyDocumentPreferences, syncFromHash } from './state.js';
import { t } from './i18n/translations.js';
import { renderHeader, bindHeaderEvents } from './components/header.js';
import { renderCommandSearch, bindCommandSearch } from './components/commandSearch.js';
import { renderFooter, bindFooterEvents } from './components/footer.js';
import { closeModal } from './components/modal.js';
import { renderHomePage, bindHomePageEvents } from './pages/home.js';
import { renderServicesPage, bindServicesPageEvents } from './pages/services.js';
import { renderApplyPage, bindApplyPageEvents } from './pages/apply.js';
import { renderTrackerPage, bindTrackerPageEvents } from './pages/tracker.js';
import { renderResultsPage, bindResultsPageEvents } from './pages/results.js';
import { renderNoticesPage, bindNoticesPageEvents } from './pages/notices.js';
import { renderCharterPage, bindCharterPageEvents } from './pages/charter.js';

function renderCurrentPage() {
  switch (state.route) {
    case 'services':
      return { html: renderServicesPage(), bind: bindServicesPageEvents };
    case 'apply':
      return { html: renderApplyPage(), bind: bindApplyPageEvents };
    case 'tracker':
      return { html: renderTrackerPage(), bind: bindTrackerPageEvents };
    case 'results':
      return { html: renderResultsPage(), bind: bindResultsPageEvents };
    case 'notices':
      return { html: renderNoticesPage(), bind: bindNoticesPageEvents };
    case 'charter':
      return { html: renderCharterPage(), bind: bindCharterPageEvents };
    case 'home':
    default:
      return { html: renderHomePage(), bind: bindHomePageEvents };
  }
}

function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  closeModal();
  applyDocumentPreferences();
  document.title = `${t('nav.' + state.route)} | ${t('siteTitle')}`;

  const page = renderCurrentPage();

  root.innerHTML = `
    ${renderHeader()}
    ${renderCommandSearch()}
    <main id="main-content" class="main-content" tabindex="-1">
      ${page.html}
    </main>
    ${renderFooter()}
  `;

  bindHeaderEvents(root);
  bindCommandSearch(root);
  bindFooterEvents(root);
  if (typeof page.bind === 'function') {
    page.bind(root.querySelector('#main-content'));
  }
}

window.addEventListener('hashchange', syncFromHash);
subscribe(renderApp);
renderApp();
