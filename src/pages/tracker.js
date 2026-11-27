/**
 * Application Status Tracker Page
 * Displays milestone-by-milestone progress, Sonali Seba payment confirmation, and SLA timelines.
 */
import { state, navigate } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { findApplicationById, getAllTrackingIds } from '../data/applications.js';

function getBannerClass(status) {
  if (status === 'approved') return 'civic-banner--success';
  if (status === 'action_required') return 'civic-banner--error';
  return 'civic-banner--warn';
}

function getTagClass(status) {
  if (status === 'approved') return 'tag--emerald';
  if (status === 'action_required') return 'tag--crimson';
  return 'tag--amber';
}

export function renderTrackerPage() {
  const bn = state.lang === 'bn';
  const queryId = (state.routeParams.get('id') || '').trim().toUpperCase();
  const record = queryId ? findApplicationById(queryId) : null;
  const availableIds = getAllTrackingIds();

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-trk-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.tracker')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.tracker')}</h1>
      </div>
      <p class="section-lead">
        ${bn
          ? 'আবেদন জমা দেওয়ার পর প্রাপ্ত ট্র্যাকিং আইডি লিখুন। প্রতিটি ধাপের তারিখ, প্রতিষ্ঠানের অনুমোদন এবং সোনালী সেবা ফি নিশ্চিতকরণের অবস্থা দেখতে পাবেন।'
          : 'Enter your Tracking ID to inspect step-by-step processing milestones, institution forwarding, Sonali Seba fee confirmation, and Citizen Charter target dates.'}
      </p>

      <div class="panel no-print" style="margin-bottom: var(--sp-5);">
        <form id="tracker-search-form" style="display:flex; gap: var(--sp-3); flex-wrap:wrap; align-items:flex-end;">
          <div class="field-group" style="flex:1; min-width: 240px;">
            <label for="tracker-id-input" class="field-label">
              ${bn ? 'আবেদন ট্র্যাকিং আইডি (যেমন: DHK-2026-4092)' : 'Application Tracking ID (e.g., DHK-2026-4092)'}
            </label>
            <input
              id="tracker-id-input"
              type="text"
              class="field-input mono"
              value="${queryId}"
              placeholder="DHK-2026-4092"
            >
          </div>
          <button type="submit" class="btn btn-primary">${bn ? 'অবস্থা যাচাই করুন' : 'Check Status'}</button>
        </form>

        <div style="margin-top: var(--sp-4); padding-top: var(--sp-3); border-top: 1px solid var(--border-light);">
          <span style="display:block; font-size: var(--text-xs); color: var(--ink-muted); margin-bottom: var(--sp-2);">
            ${bn ? 'দ্রুত পরীক্ষার জন্য নমুনা অথবা আপনার সদ্য দাখিলকৃত ট্র্যাকিং আইডি নির্বাচন করুন:' : 'Select a sample Tracking ID or a recently submitted application:'}
          </span>
          <div style="display:flex; flex-wrap:wrap; gap: var(--sp-2);">
            ${availableIds
              .map(
                (item) => `
              <button
                type="button"
                class="btn btn-quiet btn-sm mono"
                data-pick-track="${item.trackingId}"
              >${item.trackingId}${item.isUserCreated ? (bn ? ' (নতুন)' : ' (New)') : ''}</button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <div id="tracker-output" aria-live="polite">
        ${
          !queryId
            ? `
            <div class="state-box">
              <h3>${bn ? 'কোনো ট্র্যাকিং আইডি নির্বাচন করা হয়নি' : 'Enter a Tracking ID to view status'}</h3>
              <p>${bn
                ? 'উপরের ঘরে আপনার ট্র্যাকিং আইডি লিখুন অথবা নমুনা আইডি DHK-2026-4092 এ ক্লিক করে প্রক্রিয়াকরণ ধাপগুলো দেখুন।'
                : 'Enter a Tracking ID above or click sample ID DHK-2026-4092 to inspect live processing stages.'}</p>
            </div>
          `
            : !record
            ? `
            <div class="civic-banner civic-banner--error" role="alert">
              <div>
                <strong>${bn ? 'ট্র্যাকিং আইডি পাওয়া যায়নি:' : 'Tracking ID not found:'}</strong>
                <span class="mono">${queryId}</span>.
                ${bn
                  ? 'অনুগ্রহ করে আইডিটি সঠিক কিনা যাচাই করুন অথবা নমুনা আইডি DHK-2026-4092 দিয়ে দেখুন।'
                  : 'Verify the ID format (e.g., DHK-2026-4092) or select one of the sample IDs above.'}
              </div>
            </div>
          `
            : renderTrackingRecord(record, bn)
        }
      </div>
    </div>
  `;
}

function renderTrackingRecord(record, bn) {
  return `
    <div class="panel printable-sheet">
      <div class="print-only-header">
        <strong>${t('siteTitle')}</strong><br>
        <span>${bn ? 'আবেদন অবস্থা প্রতিবেদন' : 'Application Status Report'}</span>
      </div>

      <div class="civic-banner ${getBannerClass(record.overallStatus)}">
        <div>
          <strong>${bn ? 'বর্তমান অবস্থা:' : 'Current Status:'}</strong>
          <span>${pick(record.statusLabel)}</span>
        </div>
        <span class="tag ${getTagClass(record.overallStatus)}">
          ${record.isDemo ? t('common.demoTag') : bn ? 'দাখিলকৃত আবেদন' : 'Submitted Record'}
        </span>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap: var(--sp-3); margin-bottom: var(--sp-4);">
        <div>
          <span style="font-size: var(--text-xs); color: var(--ink-muted);">${bn ? 'ট্র্যাকিং আইডি' : 'Tracking ID'}</span>
          <h2 class="mono" style="margin:0; color: var(--civic-primary);">${record.trackingId}</h2>
          <p style="margin: var(--sp-1) 0 0 0; font-weight: 600;">${pick(record.serviceType)}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm no-print" id="tracker-print-btn">${t('common.print')}</button>
      </div>

      <div class="table-wrap" style="margin-bottom: var(--sp-5);">
        <table class="civic-table">
          <tbody>
            <tr>
              <th>${bn ? 'আবেদনকারীর নাম' : 'Applicant'}</th>
              <td>${record.applicantName}</td>
              <th>${bn ? 'রোল ও পরীক্ষা' : 'Roll & Exam'}</th>
              <td class="mono">${record.exam} ${record.year} (${record.roll})</td>
            </tr>
            <tr>
              <th>${bn ? 'শিক্ষাপ্রতিষ্ঠান' : 'Institution'}</th>
              <td>${record.institution}</td>
              <th>${bn ? 'দাখিলের তারিখ' : 'Submitted On'}</th>
              <td class="mono">${record.submittedDate}</td>
            </tr>
            <tr>
              <th>${bn ? 'সোনালী সেবা চালান' : 'Sonali Seba Challan'}</th>
              <td class="mono">${record.challanNo} (${localizeNum(record.feePaid)} ${t('common.bdt')})</td>
              <th>${bn ? 'চার্টার সম্ভাব্য নিষ্পত্তি' : 'Citizen Charter Target'}</th>
              <td class="mono">${record.slaTargetDate}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="font-size: var(--text-lg); margin-bottom: var(--sp-3);">
        ${bn ? 'ধাপভিত্তিক প্রক্রিয়াকরণ অগ্রগতি' : 'Step-by-Step Processing Timeline'}
      </h3>

      <ol class="timeline">
        ${record.stages
          .map((st) => {
            const cls =
              st.state === 'completed'
                ? 'is-completed'
                : st.state === 'current'
                ? 'is-current'
                : st.state === 'action'
                ? 'is-action'
                : '';
            const stateTag =
              st.state === 'completed'
                ? `<span class="tag tag--emerald">${bn ? 'সম্পন্ন' : 'Completed'}</span>`
                : st.state === 'current'
                ? `<span class="tag tag--amber">${bn ? 'চলমান' : 'In Review'}</span>`
                : st.state === 'action'
                ? `<span class="tag tag--crimson">${bn ? 'করণীয়' : 'Action Required'}</span>`
                : `<span class="tag">${bn ? 'অপেক্ষমাণ' : 'Pending'}</span>`;

            return `
            <li class="timeline-step ${cls}">
              <span class="timeline-marker" aria-hidden="true"></span>
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap: var(--sp-2); margin-bottom: 4px;">
                <strong style="font-size: var(--text-sm);">${pick(st.title)}</strong>
                ${stateTag}
                <span class="mono" style="font-size: var(--text-xs); color: var(--ink-muted);">${st.date}</span>
              </div>
              <p style="margin:0; font-size: var(--text-sm); color: var(--ink-secondary);">${pick(st.note)}</p>
            </li>
          `;
          })
          .join('')}
      </ol>
    </div>
  `;
}

export function bindTrackerPageEvents(container) {
  container.querySelectorAll('[data-trk-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-trk-nav'));
    });
  });

  const form = container.querySelector('#tracker-search-form');
  const input = container.querySelector('#tracker-id-input');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim().toUpperCase();
      navigate('tracker', val ? { id: val } : {}, { preserveScroll: true });
    });
  }

  container.querySelectorAll('[data-pick-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-pick-track');
      navigate('tracker', { id }, { preserveScroll: true });
    });
  });

  const printBtn = container.querySelector('#tracker-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
