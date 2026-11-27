/**
 * Central Reactive Application State
 * Persists language ('bn' | 'en'), fontScale ('sm' | 'md' | 'lg'), and local submitted applications.
 */

const STORAGE_KEYS = {
  LANG: 'deb_portal_lang',
  FONT: 'deb_portal_font',
  APPS: 'deb_portal_submitted_apps',
};

function safeGet(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (private browsing); continue cleanly in memory
  }
}

function loadSubmittedApps() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.APPS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const VALID_ROUTES = ['home', 'services', 'apply', 'tracker', 'results', 'notices', 'charter'];

function parseRouteFromHash() {
  const hash = (window.location.hash || '').replace(/^#\/?/, '').trim();
  const [routePart, queryPart] = hash.split('?');
  const route = VALID_ROUTES.includes(routePart) ? routePart : 'home';
  const params = new URLSearchParams(queryPart || '');
  return { route, params };
}

const initialRoute = parseRouteFromHash();

export const state = {
  lang: safeGet(STORAGE_KEYS.LANG, 'bn') === 'en' ? 'en' : 'bn',
  fontScale: ['sm', 'md', 'lg'].includes(safeGet(STORAGE_KEYS.FONT, 'md'))
    ? safeGet(STORAGE_KEYS.FONT, 'md')
    : 'md',
  route: initialRoute.route,
  routeParams: initialRoute.params,
  submittedApplications: loadSubmittedApps(),
  mobileMenuOpen: false,
  activeModal: null,
};

const listeners = new Set();

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  for (const listener of listeners) {
    listener(state);
  }
}

export function applyDocumentPreferences() {
  document.documentElement.lang = state.lang === 'bn' ? 'bn' : 'en';
  document.documentElement.setAttribute('data-font-scale', state.fontScale);
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'bn';
  if (state.lang === next) return;
  state.lang = next;
  safeSet(STORAGE_KEYS.LANG, next);
  applyDocumentPreferences();
  notify();
}

export function setFontScale(scale) {
  if (!['sm', 'md', 'lg'].includes(scale)) return;
  state.fontScale = scale;
  safeSet(STORAGE_KEYS.FONT, scale);
  applyDocumentPreferences();
  notify();
}

export function navigate(route, paramsObj = {}, options = {}) {
  const targetRoute = VALID_ROUTES.includes(route) ? route : 'home';
  const params = new URLSearchParams();
  Object.entries(paramsObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      params.set(k, String(v));
    }
  });
  const queryStr = params.toString();
  const nextHash = queryStr ? `#/${targetRoute}?${queryStr}` : `#/${targetRoute}`;

  state.route = targetRoute;
  state.routeParams = params;
  state.mobileMenuOpen = false;

  if (!options.fromHashChange && window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  }

  notify();
  if (!options.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function syncFromHash() {
  const { route, params } = parseRouteFromHash();
  state.route = route;
  state.routeParams = params;
  state.mobileMenuOpen = false;
  notify();
}

export function addSubmittedApplication(record) {
  state.submittedApplications = [record, ...state.submittedApplications];
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.APPS,
      JSON.stringify(state.submittedApplications.slice(0, 20))
    );
  } catch {
    // Ignore storage quota errors
  }
  notify();
}

export function setMobileMenuOpen(isOpen) {
  state.mobileMenuOpen = Boolean(isOpen);
  notify();
}
