/**
 * Citizen Charter (সেবা প্রদান প্রতিশ্রুতি) & Official Contact / Grievance Page
 */
import { state, navigate } from '../state.js';
import { t, pick } from '../i18n/translations.js';
import { CITIZEN_CHARTER_ITEMS, BOARD_CONTACTS } from '../data/charter.js';

export function renderCharterPage() {
  const bn = state.lang === 'bn';

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-chr-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.charter')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.charter')}</h1>
        <button type="button" class="btn btn-secondary btn-sm no-print" id="charter-print-btn">${t('common.print')}</button>
      </div>
      <p class="section-lead">
        ${bn
          ? 'সেবা প্রদান প্রতিশ্রুতি (Citizen Charter) অনুযায়ী প্রতিটি নাগরিক ও প্রাতিষ্ঠানিক সেবার নির্ধারিত সরকারি ফি, সর্বোচ্চ সময়সীমা এবং দায়িত্বপ্রাপ্ত কর্মকর্তার বিবরণ।'
          : 'Published service delivery commitments specifying official Sonali Seba fees, maximum processing timelines (SLA), and responsible board officers.'}
      </p>

      <section class="panel printable-sheet" aria-labelledby="charter-table-heading" style="margin-bottom: var(--sp-6);">
        <div class="print-only-header">
          <strong>${t('siteTitle')}</strong><br>
          <span>${t('nav.charter')}</span>
        </div>

        <h2 id="charter-table-heading" style="font-size: var(--text-xl); margin-bottom: var(--sp-3);">
          ${bn ? 'প্রধান সেবাসমূহের সময়সীমা ও ফি তালিকা' : 'Committed Service Delivery Matrix'}
        </h2>

        <div class="table-wrap">
          <table class="civic-table">
            <thead>
              <tr>
                <th scope="col">${bn ? 'ক্রমিক' : 'Code'}</th>
                <th scope="col">${bn ? 'সেবার নাম' : 'Service Name'}</th>
                <th scope="col">${bn ? 'সেবাগ্রহীতা' : 'Recipient'}</th>
                <th scope="col">${bn ? 'সরকারি ফি' : 'Official Fee'}</th>
                <th scope="col">${bn ? 'সর্বোচ্চ সময়সীমা' : 'SLA Timeline'}</th>
                <th scope="col">${bn ? 'দায়িত্বপ্রাপ্ত কর্মকর্তা' : 'Responsible Officer'}</th>
              </tr>
            </thead>
            <tbody>
              ${CITIZEN_CHARTER_ITEMS.map(
                (item) => `
                <tr>
                  <td class="mono"><strong>${item.id}</strong></td>
                  <td><strong>${pick(item.service)}</strong></td>
                  <td>${pick(item.recipient)}</td>
                  <td>${pick(item.fee)}</td>
                  <td><strong style="color: var(--civic-primary);">${pick(item.sla)}</strong></td>
                  <td>${pick(item.officer)}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="grid-2" aria-labelledby="contacts-heading">
        <article class="panel">
          <h2 id="contacts-heading" style="font-size: var(--text-xl); margin-bottom: var(--sp-3);">
            ${bn ? 'দাপ্তরিক যোগাযোগ ও হেল্পলাইন' : 'Official Contact & Helpline'}
          </h2>
          <dl style="margin:0; font-size: var(--text-sm); display:grid; gap: var(--sp-2);">
            <div>
              <dt style="font-weight:700; color: var(--ink-muted);">${bn ? 'ঠিকানা' : 'Address'}</dt>
              <dd style="margin:0;">${pick(BOARD_CONTACTS.address)}</dd>
            </div>
            <div>
              <dt style="font-weight:700; color: var(--ink-muted);">${bn ? 'তথ্য ও সেবা হেল্পলাইন' : 'Information & Citizen Helpline'}</dt>
              <dd style="margin:0;"><strong class="mono">${BOARD_CONTACTS.helpline}</strong> | <span class="mono">${BOARD_CONTACTS.officePhone}</span></dd>
            </div>
            <div>
              <dt style="font-weight:700; color: var(--ink-muted);">${bn ? 'দাপ্তরিক ইমেইল' : 'Official Email'}</dt>
              <dd style="margin:0;"><a href="mailto:${BOARD_CONTACTS.email}">${BOARD_CONTACTS.email}</a></dd>
            </div>
            <div>
              <dt style="font-weight:700; color: var(--ink-muted);">${bn ? 'অফিস সময়সূচি' : 'Office Hours'}</dt>
              <dd style="margin:0;">${pick(BOARD_CONTACTS.hours)}</dd>
            </div>
          </dl>
        </article>

        <article class="panel" style="border-left: 4px solid var(--civic-primary);">
          <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-3);">
            ${bn ? 'অভিযোগ প্রতিকার (GRS) ও অধিক্ষেত্র' : 'Grievance Redressal (GRS) & Jurisdiction'}
          </h2>
          <p style="font-size: var(--text-sm); margin-bottom: var(--sp-3);">
            <strong>${bn ? 'অভিযোগ নিষ্পত্তি:' : 'Grievance Desk:'}</strong> ${pick(BOARD_CONTACTS.grievanceOfficer)}
          </p>
          <p style="font-size: var(--text-sm); margin-bottom: var(--sp-4); color: var(--ink-secondary);">
            <strong>${bn ? 'বোর্ডের আওতাধীন ১৩ জেলা:' : 'Board Jurisdiction (13 Districts):'}</strong> ${pick(BOARD_CONTACTS.districts)}
          </p>
          <a href="#/apply" class="btn btn-primary btn-sm" data-chr-nav="apply">
            ${bn ? 'অনলাইন সেবা আবেদন করুন' : 'Start Online Application'}
          </a>
        </article>
      </section>
    </div>
  `;
}

export function bindCharterPageEvents(container) {
  container.querySelectorAll('[data-chr-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-chr-nav'));
    });
  });

  const printBtn = container.querySelector('#charter-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
