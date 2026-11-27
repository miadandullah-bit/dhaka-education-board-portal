/**
 * Instant Command Search across Services, Notices, Tracking IDs, and EIIN codes
 */
import { navigate } from '../state.js';
import { t, pick } from '../i18n/translations.js';
import { SERVICES } from '../data/services.js';
import { NOTICES } from '../data/notices.js';
import { openEiinModal } from './header.js';

export function renderCommandSearch() {
  return `
    <div class="command-search-wrap no-print" role="search" aria-label="${t('search.label')}">
      <div class="container">
        <div class="search-box-container">
          <form class="search-form" id="command-search-form" autocomplete="off">
            <div class="search-input-wrap">
              <label for="command-search-input" class="sr-only">${t('search.label')}</label>
              <input
                type="search"
                id="command-search-input"
                class="search-input"
                placeholder="${t('search.placeholder')}"
                aria-expanded="false"
                aria-controls="command-search-results"
              >
              <button
                type="button"
                id="command-search-clear"
                class="search-clear-btn"
                aria-label="${t('search.clear')}"
                hidden
              >x</button>
            </div>
            <button type="submit" class="btn btn-primary">${t('search.button')}</button>
          </form>

          <div
            id="command-search-results"
            class="search-results-panel"
            role="region"
            aria-live="polite"
            hidden
          ></div>
        </div>
      </div>
    </div>
  `;
}

function buildMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const isTrackingPattern = /^dhk-\d{4}-\d{3,6}$/i.test(q);
  const isEiinPattern = /^\d{6}$/.test(q);

  const serviceMatches = SERVICES.filter((s) => {
    const hay = `${s.title.bn} ${s.title.en} ${s.summary.bn} ${s.summary.en} ${s.id}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 5);

  const noticeMatches = NOTICES.filter((n) => {
    const hay = `${n.title.bn} ${n.title.en} ${n.summary.bn} ${n.summary.en} ${n.memoNo} ${n.category}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 4);

  return { isTrackingPattern, isEiinPattern, raw: query.trim(), serviceMatches, noticeMatches };
}

export function bindCommandSearch(container) {
  const form = container.querySelector('#command-search-form');
  const input = container.querySelector('#command-search-input');
  const clearBtn = container.querySelector('#command-search-clear');
  const panel = container.querySelector('#command-search-results');

  if (!form || !input || !panel) return;

  const closePanel = () => {
    panel.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  };

  const renderPanel = (raw) => {
    const q = raw.trim();
    clearBtn.hidden = q.length === 0;

    if (!q) {
      closePanel();
      return;
    }

    const matches = buildMatches(q);
    let html = '';

    if (matches.isTrackingPattern) {
      html += `
        <div class="search-group-title">${t('search.groupQuickAction')}</div>
        <button type="button" class="search-hit" data-search-action="track" data-val="${matches.raw.toUpperCase()}">
          <span class="search-hit-title">${t('search.openTrackerWithId')}: ${matches.raw.toUpperCase()}</span>
          <span class="search-hit-meta">${t('nav.tracker')}</span>
        </button>
      `;
    }

    if (matches.isEiinPattern) {
      html += `
        <div class="search-group-title">${t('search.groupQuickAction')}</div>
        <button type="button" class="search-hit" data-search-action="eiin" data-val="${matches.raw}">
          <span class="search-hit-title">EIIN ${matches.raw}</span>
          <span class="search-hit-meta">${t('home.cardEiInTitle')}</span>
        </button>
      `;
    }

    if (matches.serviceMatches.length > 0) {
      html += `<div class="search-group-title">${t('search.groupServices')}</div>`;
      html += matches.serviceMatches
        .map(
          (s) => `
          <button type="button" class="search-hit" data-search-action="service" data-service-id="${s.id}">
            <span class="search-hit-title">${pick(s.title)}</span>
            <span class="search-hit-meta">${pick(s.fee)} | ${s.slaDays > 0 ? `${s.slaDays} ${t('common.workingDays')}` : t('nav.results')}</span>
          </button>
        `
        )
        .join('');
    }

    if (matches.noticeMatches.length > 0) {
      html += `<div class="search-group-title">${t('search.groupNotices')}</div>`;
      html += matches.noticeMatches
        .map(
          (n) => `
          <button type="button" class="search-hit" data-search-action="notice" data-notice-id="${n.id}">
            <span class="search-hit-title">${pick(n.title)}</span>
            <span class="search-hit-meta">${n.date} | ${n.memoNo}</span>
          </button>
        `
        )
        .join('');
    }

    if (!html) {
      html = `<p style="font-size:var(--text-sm); color:var(--ink-secondary); margin:0;">${t('search.noResults')}</p>`;
    }

    panel.innerHTML = html;
    panel.hidden = false;
    input.setAttribute('aria-expanded', 'true');

    panel.querySelectorAll('[data-search-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-search-action');
        closePanel();
        if (action === 'track') {
          navigate('tracker', { id: btn.getAttribute('data-val') });
        } else if (action === 'eiin') {
          openEiinModal(btn.getAttribute('data-val'));
        } else if (action === 'service') {
          const svc = SERVICES.find((s) => s.id === btn.getAttribute('data-service-id'));
          if (svc) {
            if (svc.actionParams?.eiinModal === 'open') {
              openEiinModal();
            } else {
              navigate(svc.actionRoute, svc.actionParams || {});
            }
          }
        } else if (action === 'notice') {
          navigate('notices', { open: btn.getAttribute('data-notice-id') });
        }
      });
    });
  };

  input.addEventListener('input', () => renderPanel(input.value));
  input.addEventListener('focus', () => {
    if (input.value.trim()) renderPanel(input.value);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    closePanel();
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) {
      panel.innerHTML = `<p style="font-size:var(--text-sm); color:var(--ink-secondary); margin:0;">${t('search.emptyPrompt')}</p>`;
      panel.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      return;
    }
    const matches = buildMatches(raw);
    if (matches.isTrackingPattern) {
      closePanel();
      navigate('tracker', { id: raw.toUpperCase() });
      return;
    }
    if (matches.isEiinPattern) {
      closePanel();
      openEiinModal(raw);
      return;
    }
    renderPanel(raw);
  });

  ensureGlobalSearchListeners();
}

let globalListenersBound = false;

function handleDocumentKeydown(e) {
  const panel = document.getElementById('command-search-results');
  const input = document.getElementById('command-search-input');
  if (e.key === 'Escape' && panel && !panel.hidden) {
    panel.hidden = true;
    if (input) {
      input.setAttribute('aria-expanded', 'false');
      input.focus();
    }
  }
}

function handleDocumentClick(e) {
  const wrap = document.querySelector('.command-search-wrap');
  const panel = document.getElementById('command-search-results');
  const input = document.getElementById('command-search-input');
  if (wrap && panel && !wrap.contains(e.target)) {
    panel.hidden = true;
    if (input) input.setAttribute('aria-expanded', 'false');
  }
}

function ensureGlobalSearchListeners() {
  if (globalListenersBound) return;
  document.addEventListener('keydown', handleDocumentKeydown);
  document.addEventListener('click', handleDocumentClick);
  globalListenersBound = true;
}
