/**
 * Filterable Notice & Circular Board Page
 * Supports category filtering (SSC, HSC, Scholarship, Administrative, Orders/Tenders),
 * keyword search, and an inline accessible circular reader modal.
 */
import { state, navigate } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { NOTICES, NOTICE_CATEGORIES } from '../data/notices.js';
import { openModal } from '../components/modal.js';

function getCategoryLabel(catId) {
  const cat = NOTICE_CATEGORIES.find((c) => c.id === catId);
  return cat ? pick(cat.label) : catId;
}

function openNoticeModal(noticeId) {
  const notice = NOTICES.find((n) => n.id === noticeId);
  if (!notice) return;
  const bn = state.lang === 'bn';
  const paragraphs = notice.body[state.lang] || notice.body.en;

  openModal({
    title: pick(notice.title),
    bodyHtml: `
      <div class="printable-sheet" style="border:0; padding:0;">
        <div class="print-only-header">
          <strong>${t('siteTitle')}</strong><br>
          <span>${pick(notice.title)}</span>
        </div>

        <div class="notice-meta" style="margin-bottom: var(--sp-3);">
          <span class="tag ${notice.urgent ? 'tag--crimson' : 'tag--emerald'}">${getCategoryLabel(notice.category)}</span>
          <span class="tag tag--blue">${t('common.demoTag')}</span>
          <span class="mono">${localizeNum(notice.date)}</span>
          <span class="mono">${notice.memoNo}</span>
          <span class="mono">PDF (${notice.fileSize})</span>
        </div>

        <div style="font-size: var(--text-sm); color: var(--ink-primary); line-height: 1.7;">
          ${paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </div>

        <div class="no-print" style="margin-top: var(--sp-4); padding-top: var(--sp-3); border-top: 1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: var(--sp-2);">
          <span style="font-size: var(--text-xs); color: var(--ink-muted);">
            ${bn ? 'প্রমাণিত স্মারক নম্বর অনুযায়ী সংরক্ষিত' : 'Archived under official circular memo reference'}
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="modal-print-notice">${t('common.print')}</button>
        </div>
      </div>
    `,
    onMount: (bodyEl) => {
      const pBtn = bodyEl.querySelector('#modal-print-notice');
      if (pBtn) pBtn.addEventListener('click', () => window.print());
    },
  });
}

export function renderNoticesPage() {
  const bn = state.lang === 'bn';
  const activeCat = state.routeParams.get('category') || 'all';
  const keyword = (state.routeParams.get('q') || '').trim();
  const qLower = keyword.toLowerCase();

  const filtered = NOTICES.filter((n) => {
    const matchCat = activeCat === 'all' || n.category === activeCat;
    if (!matchCat) return false;
    if (!qLower) return true;
    const hay = `${n.title.bn} ${n.title.en} ${n.summary.bn} ${n.summary.en} ${n.memoNo} ${n.id}`.toLowerCase();
    return hay.includes(qLower);
  });

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-ntc-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.notices')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.notices')}</h1>
      </div>
      <p class="section-lead">
        ${bn
          ? 'এসএসসি, এইচএসসি, বৃত্তি, প্রশাসনিক ও দরপত্র সংক্রান্ত সকল বিজ্ঞপ্তি বিভাগ অনুযায়ী খুঁজুন এবং সরাসরি পর্দায় পড়ুন।'
          : 'Browse and filter circulars across SSC, HSC, Scholarship, Administrative, and Orders/Tenders with inline full-text reading.'}
      </p>

      <div class="tab-bar" role="group" aria-label="${bn ? 'নোটিশের বিভাগ' : 'Notice categories'}">
        ${NOTICE_CATEGORIES.map((cat) => {
          const count = cat.id === 'all' ? NOTICES.length : NOTICES.filter((n) => n.category === cat.id).length;
          return `
            <button
              type="button"
              class="tab-btn"
              data-notice-cat="${cat.id}"
              aria-pressed="${activeCat === cat.id}"
            >${pick(cat.label)} (${localizeNum(count)})</button>
          `;
        }).join('')}
      </div>

      <form id="notice-filter-form" style="display:flex; gap: var(--sp-2); flex-wrap:wrap; margin-bottom: var(--sp-5); align-items:flex-end;">
        <div class="field-group" style="flex:1; min-width: 240px;">
          <label for="notice-keyword-input" class="field-label">
            ${bn ? 'নোটিশ বা স্মারক নম্বর খুঁজুন' : 'Search notice title or memo number'}
          </label>
          <input
            id="notice-keyword-input"
            type="search"
            class="field-input"
            value="${keyword.replace(/"/g, '&quot;')}"
            placeholder="${bn ? 'যেমন: ফরম পূরণ, বৃত্তি, e-SIF, ১১৪...' : 'e.g., Form Fill-up, Scholarship, OMR...'}"
          >
        </div>
        <button type="submit" class="btn btn-primary">${t('search.button')}</button>
        ${keyword || activeCat !== 'all' ? `<button type="button" class="btn btn-quiet" id="notice-reset-filter">${bn ? 'রিসেট' : 'Reset'}</button>` : ''}
      </form>

      ${
        filtered.length === 0
          ? `
          <div class="state-box" role="status">
            <h3>${bn ? 'নির্বাচিত শর্তে কোনো নোটিশ পাওয়া যায়নি' : 'No notices match your filter'}</h3>
            <p>${bn
              ? 'অনুগ্রহ করে অন্য শব্দ ব্যবহার করুন অথবা সকল নোটিশ দেখতে রিসেট করুন।'
              : 'Try another search term or reset filters to view all board circulars.'}</p>
            <button type="button" class="btn btn-secondary btn-sm" id="notice-empty-reset">
              ${bn ? 'সকল নোটিশ দেখান' : 'Show All Notices'}
            </button>
          </div>
        `
          : `
          <div class="notice-list">
            ${filtered
              .map(
                (n) => `
              <article class="notice-row" aria-labelledby="ntc-title-${n.id}">
                <div class="notice-row-main">
                  <div class="notice-meta">
                    <span class="tag ${n.urgent ? 'tag--crimson' : 'tag--emerald'}">${getCategoryLabel(n.category)}</span>
                    ${n.urgent ? `<span class="tag tag--amber">${bn ? 'জরুরি' : 'Urgent'}</span>` : ''}
                    <span class="mono">${localizeNum(n.date)}</span>
                    <span class="mono">${n.memoNo}</span>
                    <span class="mono">${n.fileSize}</span>
                  </div>
                  <h2 id="ntc-title-${n.id}" class="notice-title">${pick(n.title)}</h2>
                  <p class="panel-desc">${pick(n.summary)}</p>
                </div>
                <div>
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-read-notice="${n.id}"
                  >${bn ? 'বিজ্ঞপ্তি পড়ুন' : 'Read Circular'}</button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `
      }
    </div>
  `;
}

export function bindNoticesPageEvents(container) {
  container.querySelectorAll('[data-ntc-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-ntc-nav'));
    });
  });

  const currentCat = state.routeParams.get('category') || 'all';
  const currentQ = state.routeParams.get('q') || '';

  container.querySelectorAll('[data-notice-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-notice-cat');
      navigate('notices', { category: cat === 'all' ? '' : cat, q: currentQ }, { preserveScroll: true });
    });
  });

  const form = container.querySelector('#notice-filter-form');
  const input = container.querySelector('#notice-keyword-input');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      navigate(
        'notices',
        { category: currentCat === 'all' ? '' : currentCat, q: input.value.trim() },
        { preserveScroll: true }
      );
    });
  }

  ['#notice-reset-filter', '#notice-empty-reset'].forEach((sel) => {
    const btn = container.querySelector(sel);
    if (btn) {
      btn.addEventListener('click', () => navigate('notices', {}, { preserveScroll: true }));
    }
  });

  container.querySelectorAll('[data-read-notice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openNoticeModal(btn.getAttribute('data-read-notice'));
    });
  });

  const autoOpenId = state.routeParams.get('open');
  if (autoOpenId) {
    openNoticeModal(autoOpenId);
  }
}
