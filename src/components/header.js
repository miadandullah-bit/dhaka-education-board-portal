/**
 * Institutional Header, Utility Bar (A-/A/A+ & Language Switcher), and Navigation
 */
import { state, setLang, setFontScale, navigate, setMobileMenuOpen } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { SAMPLE_EIIN_REGISTRY } from '../data/services.js';
import { openModal, closeModal } from './modal.js';

const NAV_ITEMS = [
  { id: 'home', key: 'nav.home' },
  { id: 'services', key: 'nav.services' },
  { id: 'apply', key: 'nav.apply' },
  { id: 'tracker', key: 'nav.tracker' },
  { id: 'results', key: 'nav.results' },
  { id: 'notices', key: 'nav.notices' },
  { id: 'charter', key: 'nav.charter' },
];

export function renderHeader() {
  const f = state.fontScale;
  const l = state.lang;

  return `
    <a href="#main-content" class="skip-link">${t('skipToContent')}</a>

    <div class="utility-bar" role="region" aria-label="Portal accessibility and language tools">
      <div class="container utility-bar-inner">
        <div class="utility-meta">
          <span>${t('utilityHelpline')}</span>
          <span class="utility-sep" aria-hidden="true">|</span>
          <span>${t('utilityEiInLabel')}</span>
        </div>

        <div class="utility-controls">
          <div class="control-group" role="group" aria-label="${t('fontLabel')}">
            <button type="button" class="control-btn" data-font-scale="sm" aria-pressed="${f === 'sm'}" aria-label="${t('fontDecrease')}">A-</button>
            <button type="button" class="control-btn" data-font-scale="md" aria-pressed="${f === 'md'}" aria-label="${t('fontReset')}">A</button>
            <button type="button" class="control-btn" data-font-scale="lg" aria-pressed="${f === 'lg'}" aria-label="${t('fontIncrease')}">A+</button>
          </div>

          <div class="control-group" role="group" aria-label="${t('langSwitchLabel')}">
            <button type="button" class="control-btn" data-lang-set="bn" aria-pressed="${l === 'bn'}">বাংলা</button>
            <button type="button" class="control-btn" data-lang-set="en" aria-pressed="${l === 'en'}">English</button>
          </div>
        </div>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-inner">
        <a href="#/home" class="brand-link" data-nav="home">
          <div class="brand-seal" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13.5" stroke="#d1fae5" stroke-width="1.5"/>
              <circle cx="16" cy="16" r="7" stroke="#fbbf24" stroke-width="1.5"/>
              <path d="M16 4V8M16 24V28M4 16H8M24 16H28" stroke="#d1fae5" stroke-width="1.5"/>
            </svg>
            <span class="brand-seal-caption">${t('sealMarker')}</span>
          </div>
          <div class="brand-text">
            <span class="brand-title">${t('siteTitle')}</span>
            <span class="brand-subtitle">${t('siteSubtitle')}</span>
          </div>
        </a>

        <button
          type="button"
          class="mobile-menu-btn"
          id="mobile-menu-toggle"
          aria-expanded="${state.mobileMenuOpen ? 'true' : 'false'}"
          aria-controls="primary-navigation"
        >
          <span>${state.mobileMenuOpen ? t('closeMenu') : t('menuToggle')}</span>
        </button>
      </div>
    </header>

    <nav class="site-nav ${state.mobileMenuOpen ? 'is-open' : ''}" id="primary-navigation" aria-label="Primary Navigation">
      <div class="container">
        <ul class="nav-list">
          ${NAV_ITEMS.map((item) => {
            const isCurrent = state.route === item.id;
            return `
              <li>
                <a
                  href="#/${item.id}"
                  class="nav-link"
                  data-nav="${item.id}"
                  ${isCurrent ? 'aria-current="page"' : ''}
                >${t(item.key)}</a>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    </nav>
  `;
}

export function bindHeaderEvents(container) {
  container.querySelectorAll('[data-font-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFontScale(btn.getAttribute('data-font-scale'));
    });
  });

  container.querySelectorAll('[data-lang-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLang(btn.getAttribute('data-lang-set'));
    });
  });

  const menuBtn = container.querySelector('#mobile-menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      setMobileMenuOpen(!state.mobileMenuOpen);
    });
  }

  container.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.getAttribute('data-nav'));
    });
  });
}

/**
 * Shared Institution EIIN Verification Modal (used by Priority Card, Search, and Services)
 */
export function openEiinModal(initialCode = '') {
  const renderLookupResult = (code) => {
    const clean = String(code || '').trim();
    if (!clean) return '';
    const found = SAMPLE_EIIN_REGISTRY.find((item) => item.eiin === clean);
    if (!found) {
      return `
        <div class="civic-banner civic-banner--error" role="alert">
          <span>${t('eiinModal.notFound')}</span>
        </div>
      `;
    }
    return `
      <div class="panel" style="margin-top: var(--sp-3); border-left: 4px solid var(--civic-primary);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom: var(--sp-2);">
          <strong>${pick(found.name)}</strong>
          <span class="tag tag--emerald">${t('common.demoTag')}: EIIN ${localizeNum(found.eiin)}</span>
        </div>
        <p style="font-size: var(--text-sm); margin-bottom: var(--sp-2); color: var(--ink-secondary);">
          ${pick(found.thana)}, ${pick(found.district)} | ${pick(found.level)}
        </p>
        <ul style="font-size: var(--text-sm); margin-bottom: var(--sp-3);">
          <li><strong>Status:</strong> ${pick(found.status)}</li>
          <li><strong>e-SIF / e-FF:</strong> ${pick(found.eSifStatus)}</li>
          <li><strong>Last Sync:</strong> <span class="mono">${found.lastVerified}</span></li>
        </ul>
        <button type="button" class="btn btn-primary btn-sm" id="modal-go-inst-services">
          ${t('eiinModal.goServices')}
        </button>
      </div>
    `;
  };

  openModal({
    title: t('eiinModal.title'),
    bodyHtml: `
      <p style="font-size: var(--text-sm); color: var(--ink-secondary);">${t('eiinModal.desc')}</p>
      <form id="eiin-modal-form" style="display:flex; gap: var(--sp-2); flex-wrap: wrap; align-items: flex-end;">
        <div class="field-group" style="flex:1; min-width: 200px;">
          <label for="eiin-code-input" class="field-label">${t('eiinModal.inputLabel')}</label>
          <input
            id="eiin-code-input"
            type="text"
            inputmode="numeric"
            maxlength="6"
            class="field-input mono"
            placeholder="108214"
            value="${initialCode}"
          >
        </div>
        <button type="submit" class="btn btn-primary">${t('eiinModal.lookupBtn')}</button>
      </form>
      <div style="margin-top: var(--sp-3); display:flex; gap: var(--sp-2); flex-wrap:wrap;">
        <button type="button" class="btn btn-quiet btn-sm" data-sample-eiin="108214">108214 (Dhaka College)</button>
        <button type="button" class="btn btn-quiet btn-sm" data-sample-eiin="108155">108155 (VNS&amp;C)</button>
      </div>
      <div id="eiin-modal-result" aria-live="polite" style="margin-top: var(--sp-4);">
        ${initialCode ? renderLookupResult(initialCode) : ''}
      </div>
    `,
    onMount: (bodyEl) => {
      const form = bodyEl.querySelector('#eiin-modal-form');
      const input = bodyEl.querySelector('#eiin-code-input');
      const resultBox = bodyEl.querySelector('#eiin-modal-result');

      const runLookup = (val) => {
        resultBox.innerHTML = `<p style="font-size:var(--text-sm);">${t('eiinModal.loading')}</p>`;
        window.setTimeout(() => {
          resultBox.innerHTML = renderLookupResult(val);
          const goBtn = resultBox.querySelector('#modal-go-inst-services');
          if (goBtn) {
            goBtn.addEventListener('click', () => {
              closeModal();
              navigate('services', { audience: 'institutions' });
            });
          }
        }, 120);
      };

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        runLookup(input.value);
      });

      bodyEl.querySelectorAll('[data-sample-eiin]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-sample-eiin');
          input.value = val;
          runLookup(val);
        });
      });

      const initialGoBtn = resultBox.querySelector('#modal-go-inst-services');
      if (initialGoBtn) {
        initialGoBtn.addEventListener('click', () => {
          closeModal();
          navigate('services', { audience: 'institutions' });
        });
      }
    },
  });
}
