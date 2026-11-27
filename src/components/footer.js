/**
 * Institutional Civic Footer
 * Built around genuine board information, contacts, and portal navigation.
 */
import { state, navigate } from '../state.js';
import { t, pick } from '../i18n/translations.js';
import { BOARD_CONTACTS } from '../data/charter.js';

export function renderFooter() {
  const bn = state.lang === 'bn';

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h2 class="footer-heading">${t('siteTitle')}</h2>
            <p style="margin-bottom: var(--sp-2); color:#cbd5e1;">${pick(BOARD_CONTACTS.address)}</p>
            <p style="margin-bottom: var(--sp-2); color:#cbd5e1;">
              ${bn ? 'হেল্পলাইন' : 'Helpline'}: <strong class="mono">${BOARD_CONTACTS.helpline}</strong> |
              ${bn ? 'দপ্তর' : 'Office'}: <span class="mono">${BOARD_CONTACTS.officePhone}</span>
            </p>
            <p style="margin-bottom: var(--sp-2); color:#cbd5e1;">
              ${bn ? 'ইমেইল' : 'Email'}: <a href="mailto:${BOARD_CONTACTS.email}" style="color:#a7f3d0;">${BOARD_CONTACTS.email}</a>
            </p>
            <p style="margin-bottom: 0; font-size: var(--text-xs); color:#94a3b8;">
              ${pick(BOARD_CONTACTS.hours)}
            </p>
          </div>

          <div>
            <h2 class="footer-heading">${bn ? 'নাগরিক ও প্রাতিষ্ঠানিক সেবা' : 'Public & Institution Services'}</h2>
            <ul class="footer-links">
              <li><a href="#/results" data-footer-nav="results">${t('nav.results')}</a></li>
              <li><a href="#/apply" data-footer-nav="apply">${t('nav.apply')}</a></li>
              <li><a href="#/tracker" data-footer-nav="tracker">${t('nav.tracker')}</a></li>
              <li><a href="#/services" data-footer-nav="services">${t('nav.services')}</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">${bn ? 'স্বচ্ছতা ও তথ্য' : 'Transparency & Governance'}</h2>
            <ul class="footer-links">
              <li><a href="#/notices" data-footer-nav="notices">${t('nav.notices')}</a></li>
              <li><a href="#/charter" data-footer-nav="charter">${t('nav.charter')}</a></li>
              <li><a href="#/charter" data-footer-nav="charter">${bn ? 'অভিযোগ প্রতিকার (GRS)' : 'Grievance Redressal (GRS)'}</a></li>
              <li><a href="https://dhakaeducationboard.gov.bd" target="_blank" rel="noopener noreferrer">${bn ? 'মূল সরকারি ডোমেইন' : 'Official Board Domain'}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>
            ${bn
              ? 'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকা | আওতাধীন এলাকা: '
              : 'BISE Dhaka | Jurisdiction: '}${pick(BOARD_CONTACTS.districts)}
          </span>
          <span>
            ${bn
              ? 'মন্ত্রণালয় গ্রহণযোগ্যতা ডেমো পোর্টাল (WCAG AA ও ৩৬০px+ মোবাইল উপযোগী)'
              : 'Ministry Acceptance Prototype (WCAG AA & 360px+ Mobile Ready)'}
          </span>
        </div>
      </div>
    </footer>
  `;
}

export function bindFooterEvents(container) {
  container.querySelectorAll('[data-footer-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.getAttribute('data-footer-nav'));
    });
  });
}
