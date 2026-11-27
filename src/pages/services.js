/**
 * Structured Service Directory Page
 * Organizes Dhaka Education Board services by Students & Guardians, Institutions (EIIN), and Teachers.
 */
import { state, navigate } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { AUDIENCE_GROUPS, SERVICES } from '../data/services.js';
import { openEiinModal } from '../components/header.js';

export function renderServicesPage() {
  const bn = state.lang === 'bn';
  const activeAudience = state.routeParams.get('audience') || 'all';
  const keyword = (state.routeParams.get('q') || '').trim();
  const qLower = keyword.toLowerCase();

  const filtered = SERVICES.filter((svc) => {
    const matchAudience = activeAudience === 'all' || svc.audience === activeAudience;
    if (!matchAudience) return false;
    if (!qLower) return true;
    const hay = `${svc.title.bn} ${svc.title.en} ${svc.summary.bn} ${svc.summary.en} ${svc.eligibility.bn} ${svc.eligibility.en}`.toLowerCase();
    return hay.includes(qLower);
  });

  const getAudienceLabel = (audId) => {
    const g = AUDIENCE_GROUPS.find((a) => a.id === audId);
    return g ? pick(g.label) : audId;
  };

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-svc-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.services')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.services')}</h1>
        <button type="button" class="btn btn-secondary btn-sm" id="svc-open-eiin">
          ${t('home.cardEiInCta')}
        </button>
      </div>
      <p class="section-lead">
        ${bn
          ? 'প্রতিটি সেবার আবেদনের যোগ্যতা, প্রয়োজনীয় কাগজপত্রের তালিকা, সরকারি সোনালী সেবা ফি এবং সিটিজেন চার্টার অনুযায়ী সময়সীমা নিচে দেওয়া হলো।'
          : 'Review eligibility criteria, required document checklists, official Sonali Seba fees, and Citizen Charter delivery timelines before starting any service.'}
      </p>

      <div class="tab-bar" role="group" aria-label="${bn ? 'সেবাগ্রহীতার ধরন' : 'Filter services by role'}">
        <button
          type="button"
          class="tab-btn"
          data-audience-tab="all"
          aria-pressed="${activeAudience === 'all'}"
        >${bn ? 'সকল সেবা' : 'All Services'} (${localizeNum(SERVICES.length)})</button>

        ${AUDIENCE_GROUPS.map((grp) => {
          const count = SERVICES.filter((s) => s.audience === grp.id).length;
          return `
            <button
              type="button"
              class="tab-btn"
              data-audience-tab="${grp.id}"
              aria-pressed="${activeAudience === grp.id}"
            >${pick(grp.label)} (${localizeNum(count)})</button>
          `;
        }).join('')}
      </div>

      <form id="service-filter-form" style="display:flex; gap: var(--sp-2); flex-wrap:wrap; margin-bottom: var(--sp-5); align-items:flex-end;">
        <div class="field-group" style="flex:1; min-width: 240px;">
          <label for="service-keyword-input" class="field-label">
            ${bn ? 'সেবা খুঁজুন (যেমন: সনদ, e-SIF, সংশোধন, পরীক্ষক)' : 'Filter services by keyword (e.g., certificate, e-SIF, correction)'}
          </label>
          <input
            id="service-keyword-input"
            type="search"
            class="field-input"
            value="${keyword.replace(/"/g, '&quot;')}"
            placeholder="${bn ? 'কীওয়ার্ড লিখুন...' : 'Type keyword...'}"
          >
        </div>
        <button type="submit" class="btn btn-primary">${t('search.button')}</button>
        ${keyword || activeAudience !== 'all' ? `<button type="button" class="btn btn-quiet" id="service-reset-filter">${bn ? 'রিসেট' : 'Reset'}</button>` : ''}
      </form>

      ${
        filtered.length === 0
          ? `
          <div class="state-box" role="status">
            <h3>${bn ? 'নির্বাচিত শর্তে কোনো সেবা পাওয়া যায়নি' : 'No services match your current filter'}</h3>
            <p>${bn
              ? 'কীওয়ার্ড পরিবর্তন করুন অথবা সকল সেবার তালিকা দেখতে ফিল্টার রিসেট করুন।'
              : 'Try clearing the search keyword or switching back to All Services.'}</p>
            <button type="button" class="btn btn-secondary btn-sm" id="service-empty-reset">
              ${bn ? 'সকল সেবা দেখান' : 'Show All Services'}
            </button>
          </div>
        `
          : `
          <div style="display:flex; flex-direction:column; gap: var(--sp-4);">
            ${filtered
              .map(
                (svc) => `
              <article class="panel" aria-labelledby="svc-title-${svc.id}">
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap: var(--sp-3); margin-bottom: var(--sp-3); padding-bottom: var(--sp-3); border-bottom: 1px solid var(--border-light);">
                  <div style="flex:1; min-width: 240px;">
                    <span class="tag tag--emerald" style="margin-bottom: var(--sp-2);">${getAudienceLabel(svc.audience)}</span>
                    <h2 id="svc-title-${svc.id}" style="font-size: var(--text-xl); margin-bottom: var(--sp-1);">${pick(svc.title)}</h2>
                    <p style="margin:0; font-size: var(--text-sm); color: var(--ink-secondary);">${pick(svc.summary)}</p>
                  </div>
                  <div style="display:flex; flex-direction:column; align-items:flex-start; gap: var(--sp-1); min-width: 190px; background: var(--bg-subtle); padding: var(--sp-3); border-radius: var(--radius-sm); border: 1px solid var(--border-light);">
                    <span style="font-size: var(--text-xs); color: var(--ink-muted);">${t('common.feeLabel')}</span>
                    <strong style="font-size: var(--text-sm); color: var(--civic-primary);">${pick(svc.fee)}</strong>
                    <span style="font-size: var(--text-xs); color: var(--ink-muted); margin-top: 4px;">${t('common.slaLabel')}: <strong>${
                      svc.slaDays > 0
                        ? `${localizeNum(svc.slaDays)} ${t('common.workingDays')}`
                        : bn
                        ? 'তাৎক্ষণিক'
                        : 'Immediate'
                    }</strong></span>
                  </div>
                </div>

                <div class="grid-2" style="gap: var(--sp-4); margin-bottom: var(--sp-4);">
                  <div>
                    <h3 style="font-size: var(--text-sm); margin-bottom: var(--sp-1);">${t('common.eligibilityLabel')}</h3>
                    <p style="font-size: var(--text-sm); color: var(--ink-secondary); margin:0;">${pick(svc.eligibility)}</p>
                  </div>
                  <div>
                    <h3 style="font-size: var(--text-sm); margin-bottom: var(--sp-1);">${t('common.docsLabel')}</h3>
                    <ul style="font-size: var(--text-sm); color: var(--ink-secondary); margin:0; padding-left: var(--sp-5);">
                      ${(svc.documents[state.lang] || svc.documents.en).map((doc) => `<li>${doc}</li>`).join('')}
                    </ul>
                  </div>
                </div>

                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap: var(--sp-3); padding-top: var(--sp-3); border-top: 1px solid var(--border-light);">
                  <span style="font-size: var(--text-xs); color: var(--ink-muted);">
                    <strong>${t('common.channelLabel')}:</strong> ${t('common.channelValue')}
                  </span>
                  <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    data-launch-service="${svc.id}"
                  >${pick(svc.actionLabel)}</button>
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

export function bindServicesPageEvents(container) {
  container.querySelectorAll('[data-svc-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-svc-nav'));
    });
  });

  const eiinBtn = container.querySelector('#svc-open-eiin');
  if (eiinBtn) {
    eiinBtn.addEventListener('click', () => openEiinModal());
  }

  const currentKeyword = state.routeParams.get('q') || '';
  const currentAudience = state.routeParams.get('audience') || 'all';

  container.querySelectorAll('[data-audience-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const aud = btn.getAttribute('data-audience-tab');
      navigate('services', { audience: aud === 'all' ? '' : aud, q: currentKeyword }, { preserveScroll: true });
    });
  });

  const filterForm = container.querySelector('#service-filter-form');
  const keywordInput = container.querySelector('#service-keyword-input');
  if (filterForm && keywordInput) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      navigate(
        'services',
        { audience: currentAudience === 'all' ? '' : currentAudience, q: keywordInput.value.trim() },
        { preserveScroll: true }
      );
    });
  }

  ['#service-reset-filter', '#service-empty-reset'].forEach((sel) => {
    const btn = container.querySelector(sel);
    if (btn) {
      btn.addEventListener('click', () => navigate('services', {}, { preserveScroll: true }));
    }
  });

  container.querySelectorAll('[data-launch-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svcId = btn.getAttribute('data-launch-service');
      const svc = SERVICES.find((s) => s.id === svcId);
      if (!svc) return;
      if (svc.actionParams?.eiinModal === 'open') {
        openEiinModal();
      } else {
        navigate(svc.actionRoute, svc.actionParams || {});
      }
    });
  });

  if (state.routeParams.get('eiinModal') === 'open') {
    openEiinModal();
  }
}
