/**
 * Portal Home Page: Priority Citizen Entry Hub, Audience Directory, Urgent Notices & Charter Strip
 */
import { state, navigate } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { AUDIENCE_GROUPS } from '../data/services.js';
import { NOTICES, NOTICE_CATEGORIES } from '../data/notices.js';
import { CITIZEN_CHARTER_ITEMS } from '../data/charter.js';
import { openEiinModal } from '../components/header.js';

export function renderHomePage() {
  const bn = state.lang === 'bn';
  const latestNotices = NOTICES.slice(0, 4);
  const charterPreview = CITIZEN_CHARTER_ITEMS.slice(0, 4);

  const getCategoryLabel = (catId) => {
    const found = NOTICE_CATEGORIES.find((c) => c.id === catId);
    return found ? pick(found.label) : catId;
  };

  return `
    <div class="container">
      <div class="civic-banner civic-banner--info" role="note">
        <span>${t('home.demoNoticeBanner')}</span>
        <span class="tag tag--blue">${t('common.demoTag')}</span>
      </div>

      <section class="civic-hero" aria-labelledby="home-hero-title">
        <p class="civic-hero-kicker">${t('home.heroEyebrow')}</p>
        <h1 id="home-hero-title">${t('home.heroTitle')}</h1>
        <p>${t('home.heroDesc')}</p>
      </section>

      <section class="section-block" aria-labelledby="priority-heading">
        <div class="section-header">
          <h2 id="priority-heading" style="margin:0;">${t('home.priorityHeading')}</h2>
        </div>
        <p class="section-lead">${t('home.prioritySub')}</p>

        <div class="grid-2">
          <article class="panel panel--priority">
            <div>
              <span class="tag tag--emerald" style="margin-bottom: var(--sp-2);">${bn ? 'তাৎক্ষণিক সেবা' : 'Instant Access'}</span>
              <h3 class="panel-title">${t('home.cardResultsTitle')}</h3>
              <p class="panel-desc">${t('home.cardResultsDesc')}</p>
            </div>
            <div>
              <a href="#/results" class="btn btn-primary" data-home-route="results">${t('home.cardResultsCta')}</a>
            </div>
          </article>

          <article class="panel panel--priority">
            <div>
              <span class="tag tag--emerald" style="margin-bottom: var(--sp-2);">${bn ? 'অনলাইন ফরম ও ফি হিসাব' : 'Guided Form & Fee Calc'}</span>
              <h3 class="panel-title">${t('home.cardApplyTitle')}</h3>
              <p class="panel-desc">${t('home.cardApplyDesc')}</p>
            </div>
            <div>
              <a href="#/apply" class="btn btn-primary" data-home-route="apply">${t('home.cardApplyCta')}</a>
            </div>
          </article>

          <article class="panel panel--priority">
            <div>
              <span class="tag tag--amber" style="margin-bottom: var(--sp-2);">${bn ? 'ধাপভিত্তিক অবস্থা' : 'Live Milestones'}</span>
              <h3 class="panel-title">${t('home.cardTrackerTitle')}</h3>
              <p class="panel-desc">${t('home.cardTrackerDesc')}</p>
            </div>
            <div>
              <a href="#/tracker" class="btn btn-secondary" data-home-route="tracker">${t('home.cardTrackerCta')}</a>
            </div>
          </article>

          <article class="panel panel--priority">
            <div>
              <span class="tag tag--blue" style="margin-bottom: var(--sp-2);">${bn ? 'প্রতিষ্ঠান কোড' : 'Institution Registry'}</span>
              <h3 class="panel-title">${t('home.cardEiInTitle')}</h3>
              <p class="panel-desc">${t('home.cardEiInDesc')}</p>
            </div>
            <div>
              <button type="button" class="btn btn-secondary" id="home-open-eiin">${t('home.cardEiInCta')}</button>
            </div>
          </article>
        </div>
      </section>

      <section class="section-block" aria-labelledby="audience-heading">
        <div class="section-header">
          <h2 id="audience-heading" style="margin:0;">${t('home.audienceHeading')}</h2>
          <a href="#/services" data-home-route="services" style="font-size: var(--text-sm); font-weight: 600;">
            ${t('nav.services')}
          </a>
        </div>
        <p class="section-lead">${t('home.audienceSub')}</p>

        <div class="audience-row">
          ${AUDIENCE_GROUPS.map(
            (group) => `
            <article class="audience-item">
              <div>
                <h3 class="panel-title">${pick(group.label)}</h3>
                <p class="panel-desc">${pick(group.desc)}</p>
              </div>
              <div>
                <a
                  href="#/services?audience=${group.id}"
                  class="btn btn-quiet btn-sm"
                  data-audience-link="${group.id}"
                >${bn ? 'সেবাসমূহ দেখুন' : 'Browse Services'}</a>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <section class="section-block split-layout" aria-labelledby="notices-preview-heading">
        <div>
          <div class="section-header">
            <h2 id="notices-preview-heading" style="margin:0;">${t('home.latestNoticesHeading')}</h2>
            <a href="#/notices" data-home-route="notices" style="font-size: var(--text-sm); font-weight: 600;">
              ${t('home.viewAllNotices')}
            </a>
          </div>

          <div class="notice-list">
            ${latestNotices
              .map(
                (n) => `
              <article class="notice-row">
                <div class="notice-row-main">
                  <div class="notice-meta">
                    <span class="tag ${n.urgent ? 'tag--crimson' : 'tag--emerald'}">${getCategoryLabel(n.category)}</span>
                    <span class="mono">${localizeNum(n.date)}</span>
                    <span class="mono">${n.memoNo}</span>
                  </div>
                  <h3 class="notice-title">${pick(n.title)}</h3>
                  <p class="panel-desc">${pick(n.summary)}</p>
                </div>
                <div>
                  <a href="#/notices?open=${n.id}" class="btn btn-quiet btn-sm" data-open-notice="${n.id}">
                    ${t('common.viewDetails')}
                  </a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <aside aria-labelledby="charter-strip-heading">
          <div class="section-header">
            <h2 id="charter-strip-heading" style="margin:0;">${t('home.charterHighlightHeading')}</h2>
          </div>
          <p class="section-lead">${t('home.charterHighlightDesc')}</p>

          <div class="table-wrap">
            <table class="civic-table">
              <thead>
                <tr>
                  <th scope="col">${bn ? 'সেবা' : 'Service'}</th>
                  <th scope="col">${bn ? 'সময়সীমা' : 'SLA'}</th>
                </tr>
              </thead>
              <tbody>
                ${charterPreview
                  .map(
                    (c) => `
                  <tr>
                    <td>${pick(c.service)}</td>
                    <td><strong>${pick(c.sla)}</strong></td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div style="margin-top: var(--sp-3);">
            <a href="#/charter" class="btn btn-secondary btn-sm" data-home-route="charter">
              ${t('home.viewFullCharter')}
            </a>
          </div>
        </aside>
      </section>
    </div>
  `;
}

export function bindHomePageEvents(container) {
  container.querySelectorAll('[data-home-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-home-route'));
    });
  });

  container.querySelectorAll('[data-audience-link]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate('services', { audience: el.getAttribute('data-audience-link') });
    });
  });

  container.querySelectorAll('[data-open-notice]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate('notices', { open: el.getAttribute('data-open-notice') });
    });
  });

  const eiinBtn = container.querySelector('#home-open-eiin');
  if (eiinBtn) {
    eiinBtn.addEventListener('click', () => openEiinModal());
  }
}
