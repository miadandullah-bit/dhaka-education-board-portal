/**
 * Exam Result Lookup & Printable Marksheet View
 */
import { state, navigate } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import { SAMPLE_RESULTS, GRADING_SCALE, lookupResult } from '../data/results.js';

const resultFormState = {
  exam: 'SSC',
  year: '2026',
  roll: '',
  regNo: '',
  searched: false,
  error: '',
  record: null,
};

export function renderResultsPage() {
  const bn = state.lang === 'bn';

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-res-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.results')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.results')}</h1>
      </div>
      <p class="section-lead">
        ${bn
          ? 'ঢাকা শিক্ষা বোর্ডের অধীনে অনুষ্ঠিত এসএসসি ও এইচএসসি পরীক্ষার বিষয়ভিত্তিক গ্রেড ও জিপিএ ফলাফল যাচাই করুন এবং প্রিন্ট করুন।'
          : 'Look up official SSC and HSC examination grades and GPA breakdowns under BISE Dhaka, formatted cleanly for printing.'}
      </p>

      <div class="split-layout">
        <div>
          <form id="result-lookup-form" class="panel no-print" novalidate style="margin-bottom: var(--sp-5);">
            <div class="form-grid">
              <div class="field-group">
                <label for="res-exam" class="field-label">${bn ? 'পরীক্ষা' : 'Examination'}</label>
                <select id="res-exam" name="exam" class="field-select">
                  <option value="SSC" ${resultFormState.exam === 'SSC' ? 'selected' : ''}>SSC / Equivalent</option>
                  <option value="HSC" ${resultFormState.exam === 'HSC' ? 'selected' : ''}>HSC / Equivalent</option>
                </select>
              </div>

              <div class="field-group">
                <label for="res-year" class="field-label">${bn ? 'পরীক্ষার বছর' : 'Year'}</label>
                <select id="res-year" name="year" class="field-select">
                  <option value="2026" ${resultFormState.year === '2026' ? 'selected' : ''}>${localizeNum('2026')}</option>
                  <option value="2025" ${resultFormState.year === '2025' ? 'selected' : ''}>${localizeNum('2025')}</option>
                </select>
              </div>

              <div class="field-group">
                <label for="res-roll" class="field-label">${bn ? 'রোল নম্বর (৬ অঙ্ক)' : 'Roll Number (6 digits)'}</label>
                <input id="res-roll" name="roll" type="text" inputmode="numeric" maxlength="6" class="field-input mono" value="${resultFormState.roll}" placeholder="142890">
              </div>

              <div class="field-group">
                <label for="res-reg" class="field-label">${bn ? 'রেজিস্ট্রেশন নম্বর (১০ অঙ্ক)' : 'Registration Number (10 digits)'}</label>
                <input id="res-reg" name="regNo" type="text" inputmode="numeric" maxlength="10" class="field-input mono" value="${resultFormState.regNo}" placeholder="2110548291">
              </div>
            </div>

            ${
              resultFormState.error
                ? `<div class="civic-banner civic-banner--error" role="alert" style="margin-top: var(--sp-4); margin-bottom:0;"><span>${resultFormState.error}</span></div>`
                : ''
            }

            <div style="display:flex; flex-wrap:wrap; gap: var(--sp-2); margin-top: var(--sp-4);">
              <button type="submit" class="btn btn-primary">${bn ? 'ফলাফল দেখুন' : 'Get Result'}</button>
              <button type="button" class="btn btn-quiet" id="res-reset-btn">${bn ? 'মুছুন' : 'Clear'}</button>
            </div>

            <div style="margin-top: var(--sp-4); padding-top: var(--sp-3); border-top: 1px solid var(--border-light);">
              <span style="display:block; font-size: var(--text-xs); color: var(--ink-muted); margin-bottom: var(--sp-2);">
                ${bn ? 'দ্রুত পরীক্ষার জন্য নমুনা রোল ও রেজিস্ট্রেশন নম্বর:' : 'Quick-fill sample examinee credentials:'}
              </span>
              <div style="display:flex; flex-wrap:wrap; gap: var(--sp-2);">
                ${SAMPLE_RESULTS.map(
                  (sample, idx) => `
                  <button
                    type="button"
                    class="btn btn-quiet btn-sm mono"
                    data-sample-result="${idx}"
                  >${sample.exam} ${sample.year}: ${sample.roll}</button>
                `
                ).join('')}
              </div>
            </div>
          </form>

          <div id="result-output" aria-live="polite">
            ${renderResultOutput(bn)}
          </div>
        </div>

        <aside class="panel no-print" aria-labelledby="grading-scale-heading">
          <h2 id="grading-scale-heading" style="font-size: var(--text-lg); margin-bottom: var(--sp-3);">
            ${bn ? 'জাতীয় গ্রেডিং পদ্ধতি' : 'Official Grading Scale'}
          </h2>
          <div class="table-wrap">
            <table class="civic-table">
              <thead>
                <tr>
                  <th scope="col">${bn ? 'নম্বর (%)' : 'Marks (%)'}</th>
                  <th scope="col">${bn ? 'লেটার গ্রেড' : 'Grade'}</th>
                  <th scope="col">${bn ? 'জিপিএ' : 'Point'}</th>
                </tr>
              </thead>
              <tbody>
                ${GRADING_SCALE.map(
                  (g) => `
                  <tr>
                    <td class="mono">${localizeNum(g.range)}</td>
                    <td class="mono"><strong>${g.letter}</strong></td>
                    <td class="mono">${localizeNum(g.point)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderResultOutput(bn) {
  if (!resultFormState.searched) {
    return `
      <div class="state-box">
        <h3>${bn ? 'ফলাফল অনুসন্ধানের জন্য প্রস্তুত' : 'Ready to Look Up Examination Result'}</h3>
        <p>${bn
          ? 'রোল ও রেজিস্ট্রেশন নম্বর দিয়ে অনুসন্ধান করুন অথবা উপরের যেকোনো নমুনা পরীক্ষার্থীর বাটনে ক্লিক করে পূর্ণাঙ্গ নম্বরপত্র দেখুন।'
          : 'Enter Roll and Registration numbers or click any sample examinee button above to preview a complete marksheet.'}</p>
      </div>
    `;
  }

  if (!resultFormState.record) {
    return `
      <div class="civic-banner civic-banner--warn" role="status">
        <span>${bn
          ? 'প্রদত্ত পরীক্ষা, বছর, রোল ও রেজিস্ট্রেশন নম্বরের সাথে মিল পাওয়া যায়নি। নমুনা পরীক্ষার্থীর বাটনগুলো ব্যবহার করে দেখতে পারেন।'
          : 'No matching record found for the entered Exam, Year, Roll, and Registration Number. Try one of the sample records above.'}</span>
      </div>
    `;
  }

  const r = resultFormState.record;
  return `
    <article class="panel printable-sheet" aria-label="${bn ? 'নম্বরপত্র বিবরণী' : 'Academic Marksheet'}">
      <div class="print-only-header">
        <strong>${t('siteTitle')}</strong><br>
        <span>${r.exam} ${bn ? 'পরীক্ষার নম্বরপত্র' : 'Examination Marksheet'} (${r.year})</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap: var(--sp-3); margin-bottom: var(--sp-4); padding-bottom: var(--sp-3); border-bottom: 2px solid var(--civic-primary);">
        <div>
          <span class="tag tag--blue" style="margin-bottom: var(--sp-1);">${t('common.demoTag')}</span>
          <h2 style="margin:0; font-size: var(--text-xl);">${r.exam} ${bn ? 'ফলাফল' : 'Result'} ${localizeNum(r.year)}</h2>
        </div>
        <div style="display:flex; align-items:center; gap: var(--sp-3);">
          <div style="text-align:right;">
            <span style="display:block; font-size: var(--text-xs); color: var(--ink-muted);">GPA</span>
            <strong class="mono" style="font-size: var(--text-2xl); color: var(--civic-primary);">${localizeNum(r.gpa)}</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-sm no-print" id="result-print-btn">${t('common.print')}</button>
        </div>
      </div>

      <div class="table-wrap" style="margin-bottom: var(--sp-5);">
        <table class="civic-table">
          <tbody>
            <tr>
              <th>${bn ? 'রোল নম্বর' : 'Roll No'}</th>
              <td class="mono">${r.roll}</td>
              <th>${bn ? 'রেজিস্ট্রেশন নম্বর' : 'Reg No'}</th>
              <td class="mono">${r.regNo}</td>
            </tr>
            <tr>
              <th>${bn ? 'পরীক্ষার্থীর নাম' : 'Name'}</th>
              <td colspan="3"><strong>${r.name}</strong></td>
            </tr>
            <tr>
              <th>${bn ? 'পিতার নাম' : "Father's Name"}</th>
              <td>${r.fatherName}</td>
              <th>${bn ? 'মাতার নাম' : "Mother's Name"}</th>
              <td>${r.motherName}</td>
            </tr>
            <tr>
              <th>${bn ? 'বিভাগ ও ধরন' : 'Group & Type'}</th>
              <td>${pick(r.group)} (${pick(r.studentType)})</td>
              <th>${bn ? 'ফলাফল' : 'Result'}</th>
              <td><strong style="color: var(--civic-primary);">${pick(r.resultStatus)}</strong></td>
            </tr>
            <tr>
              <th>${bn ? 'প্রতিষ্ঠান' : 'Institution'}</th>
              <td colspan="3">${pick(r.institution)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="font-size: var(--text-base); margin-bottom: var(--sp-2);">${bn ? 'বিষয়ভিত্তিক গ্রেড শীট' : 'Subject-Wise Grade Sheet'}</h3>
      <div class="table-wrap">
        <table class="civic-table">
          <thead>
            <tr>
              <th scope="col">${bn ? 'কোড' : 'Code'}</th>
              <th scope="col">${bn ? 'বিষয়ের নাম' : 'Subject'}</th>
              <th scope="col">${bn ? 'গ্রেড' : 'Grade'}</th>
              <th scope="col">${bn ? 'গ্রেড পয়েন্ট' : 'GP'}</th>
            </tr>
          </thead>
          <tbody>
            ${r.subjects
              .map(
                (sub) => `
              <tr>
                <td class="mono">${sub.code}</td>
                <td>${pick(sub.name)}</td>
                <td class="mono"><strong>${sub.grade}</strong></td>
                <td class="mono">${localizeNum(sub.point)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

export function bindResultsPageEvents(container) {
  container.querySelectorAll('[data-res-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-res-nav'));
    });
  });

  const form = container.querySelector('#result-lookup-form');
  if (form) {
    form.querySelectorAll('input, select').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.name) resultFormState[el.name] = el.value;
      });
      el.addEventListener('change', () => {
        if (el.name) resultFormState[el.name] = el.value;
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bn = state.lang === 'bn';
      if (!/^\d{6}$/.test(resultFormState.roll.trim()) || !/^\d{10}$/.test(resultFormState.regNo.trim())) {
        resultFormState.error = bn
          ? 'সঠিক ৬ অঙ্কের রোল নম্বর এবং ১০ অঙ্কের রেজিস্ট্রেশন নম্বর লিখুন।'
          : 'Please enter a valid 6-digit Roll Number and 10-digit Registration Number.';
        resultFormState.searched = false;
      } else {
        resultFormState.error = '';
        resultFormState.searched = true;
        resultFormState.record = lookupResult(resultFormState);
      }
      navigate('results', {}, { preserveScroll: true });
    });
  }

  container.querySelectorAll('[data-sample-result]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sample = SAMPLE_RESULTS[Number(btn.getAttribute('data-sample-result'))];
      if (!sample) return;
      resultFormState.exam = sample.exam;
      resultFormState.year = sample.year;
      resultFormState.roll = sample.roll;
      resultFormState.regNo = sample.regNo;
      resultFormState.error = '';
      resultFormState.searched = true;
      resultFormState.record = sample;
      navigate('results', {}, { preserveScroll: true });
    });
  });

  const resetBtn = container.querySelector('#res-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resultFormState.roll = '';
      resultFormState.regNo = '';
      resultFormState.error = '';
      resultFormState.searched = false;
      resultFormState.record = null;
      navigate('results', {}, { preserveScroll: true });
    });
  }

  const printBtn = container.querySelector('#result-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
