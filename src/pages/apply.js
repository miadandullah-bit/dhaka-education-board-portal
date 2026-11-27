/**
 * Interactive Multi-Step Application & Fee Calculation Workflow
 * Supports: (1) Name / Parent Name / DOB Correction, (2) Duplicate Document Request
 */
import { state, navigate, addSubmittedApplication } from '../state.js';
import { t, pick, localizeNum } from '../i18n/translations.js';
import {
  EXAM_LEVELS,
  CORRECTION_TYPES,
  DUPLICATE_DOC_TYPES,
  URGENCY_OPTIONS,
  calculateApplicationFee,
  getRequiredChecklist,
} from '../data/fees.js';

const draft = {
  step: 1,
  flow: 'correction',
  exam: 'SSC',
  year: '2024',
  roll: '',
  regNo: '',
  applicantName: '',
  institution: '',
  mobile: '',
  // Correction specifics
  correctionType: 'student_name_spelling',
  currentText: '',
  requestedText: '',
  correctionReason: '',
  // Duplicate specifics
  documentType: 'certificate',
  urgency: 'standard',
  gdNumber: '',
  policeStation: '',
  newspaperName: '',
  // Checklist
  checkedDocs: {},
  // Result
  submittedRecord: null,
  errors: {},
};

function resetDraftForFlow(flow) {
  draft.step = 1;
  draft.flow = flow === 'duplicate' ? 'duplicate' : 'correction';
  draft.errors = {};
  draft.submittedRecord = null;
}

function validateStep(stepNum) {
  const bn = state.lang === 'bn';
  const errors = {};

  if (stepNum === 1) {
    if (!draft.applicantName.trim() || draft.applicantName.trim().length < 3) {
      errors.applicantName = bn ? 'আবেদনকারীর পূর্ণ নাম লিখুন (ন্যূনতম ৩ অক্ষর)।' : 'Enter applicant full name (minimum 3 characters).';
    }
    if (!/^\d{6}$/.test(draft.roll.trim())) {
      errors.roll = bn ? 'সঠিক ৬ অঙ্কের পরীক্ষার রোল নম্বর লিখুন (যেমন: 142890)।' : 'Enter a valid 6-digit exam roll number (e.g., 142890).';
    }
    if (!/^\d{10}$/.test(draft.regNo.trim())) {
      errors.regNo = bn ? 'সঠিক ১০ অঙ্কের রেজিস্ট্রেশন নম্বর লিখুন।' : 'Enter a valid 10-digit registration number.';
    }
    if (!draft.institution.trim()) {
      errors.institution = bn ? 'শিক্ষাপ্রতিষ্ঠানের নাম বা EIIN নম্বর লিখুন।' : 'Enter institution name or 6-digit EIIN.';
    }
    if (!/^01[3-9]\d{8}$/.test(draft.mobile.trim())) {
      errors.mobile = bn ? 'সঠিক ১১ অঙ্কের বাংলাদেশি মোবাইল নম্বর দিন (01XXXXXXXXX)।' : 'Enter a valid 11-digit mobile number (01XXXXXXXXX).';
    }
  }

  if (stepNum === 2) {
    if (draft.flow === 'correction') {
      if (!draft.currentText.trim()) {
        errors.currentText = bn ? 'সনদে বর্তমানে যে ভুল তথ্য আছে তা লিখুন।' : 'Enter the current recorded value.';
      }
      if (!draft.requestedText.trim()) {
        errors.requestedText = bn ? 'সংশোধনের পর যে সঠিক তথ্য হবে তা লিখুন।' : 'Enter the requested corrected value.';
      } else if (draft.requestedText.trim() === draft.currentText.trim()) {
        errors.requestedText = bn ? 'বর্তমান ও সংশোধিত তথ্য এক হতে পারবে না।' : 'Corrected value must differ from the current value.';
      }
      if (!draft.correctionReason.trim() || draft.correctionReason.trim().length < 10) {
        errors.correctionReason = bn ? 'সংশোধনের কারণ সংক্ষেপে লিখুন (ন্যূনতম ১০ অক্ষর)।' : 'Briefly explain the reason for correction (minimum 10 characters).';
      }
    } else {
      if (!draft.gdNumber.trim()) {
        errors.gdNumber = bn ? 'থানার সাধারণ ডায়েরি (GD) নম্বর লিখুন।' : 'Enter the Police General Diary (GD) number.';
      }
      if (!draft.policeStation.trim()) {
        errors.policeStation = bn ? 'থানার নাম লিখুন।' : 'Enter the police station name.';
      }
      if (!draft.newspaperName.trim()) {
        errors.newspaperName = bn ? 'বিজ্ঞপ্তি প্রকাশিত দৈনিক পত্রিকার নাম লিখুন।' : 'Enter the newspaper name where the loss notice was published.';
      }
    }
  }

  if (stepNum === 3) {
    const checklist = getRequiredChecklist(draft.flow, draft);
    const missing = checklist.filter((item) => !draft.checkedDocs[item.id]);
    if (missing.length > 0) {
      errors.checklist = bn
        ? 'আবেদন জমা দেওয়ার পূর্বে সকল বাধ্যতামূলক কাগজপত্রের চেকলিস্ট নিশ্চিত করুন।'
        : 'Confirm all mandatory supporting documents before proceeding.';
    }
  }

  draft.errors = errors;
  return Object.keys(errors).length === 0;
}

function buildSubmissionRecord() {
  const feeData = calculateApplicationFee(draft.flow, draft);
  const randCode = Math.floor(5000 + Math.random() * 4900);
  const trackingId = `DHK-2026-${randCode}`;
  const challanNo = `SSB-261127-${Math.floor(10000 + Math.random() * 89999)}`;
  const today = new Date().toISOString().slice(0, 10);

  const svcTitle =
    draft.flow === 'correction'
      ? {
          bn: `তথ্য সংশোধন (${draft.exam} ${draft.year})`,
          en: `Record Correction (${draft.exam} ${draft.year})`,
        }
      : {
          bn: `দ্বিনকল নথি আবেদন (${draft.exam} ${draft.year})`,
          en: `Duplicate Document Request (${draft.exam} ${draft.year})`,
        };

  return {
    trackingId,
    isDemo: false,
    serviceType: svcTitle,
    applicantName: draft.applicantName.trim(),
    exam: draft.exam,
    year: draft.year,
    roll: draft.roll.trim(),
    institution: draft.institution.trim(),
    submittedDate: today,
    slaTargetDate: `${feeData.slaDays} working days`,
    feePaid: feeData.total,
    challanNo,
    paymentStatus: 'pending_sonali_seba',
    overallStatus: 'submitted',
    statusLabel: {
      bn: 'আবেদন দাখিল হয়েছে (প্রতিষ্ঠান যাচাই ও ফি পরিশোধ অপেক্ষমাণ)',
      en: 'Submitted (Awaiting Institution Forwarding & Sonali Seba Payment)',
    },
    stages: [
      {
        title: { bn: 'অনলাইন আবেদন দাখিল', en: 'Online Application Submitted' },
        date: `${today} (Just now)`,
        state: 'completed',
        note: {
          bn: `ট্র্যাকিং আইডি ${trackingId} ও সোনালী সেবা চালান ${challanNo} তৈরি হয়েছে।`,
          en: `Tracking ID ${trackingId} and Sonali Seba challan ${challanNo} generated.`,
        },
      },
      {
        title: { bn: 'প্রতিষ্ঠান প্রধানের অনলাইন ফরওয়ার্ডিং', en: 'Institution Head Forwarding' },
        date: 'In Progress',
        state: 'current',
        note: {
          bn: `${draft.institution.trim()} এর EIIN প্যানেলে অনুমোদনের জন্য প্রেরিত।`,
          en: `Routed to ${draft.institution.trim()} EIIN panel for verification.`,
        },
      },
      {
        title: { bn: 'সোনালী সেবা ফি পরিশোধ ও যাচাই', en: 'Sonali Seba Fee Settlement' },
        date: 'Pending',
        state: 'pending',
        note: {
          bn: `নির্ধারিত মোট ফি ${feeData.total} টাকা সোনালী সেবায় জমা দিতে হবে।`,
          en: `Pay total fee of BDT ${feeData.total} via Sonali Seba.`,
        },
      },
      {
        title: { bn: 'বোর্ড পর্যালোচনা ও চূড়ান্ত নিষ্পত্তি', en: 'Board Review & Final Issuance' },
        date: 'Pending',
        state: 'pending',
        note: {
          bn: `সিটিজেন চার্টার অনুযায়ী আনুমানিক সময়সীমা ${feeData.slaDays} কর্মদিবস।`,
          en: `Estimated Citizen Charter SLA: ${feeData.slaDays} working days.`,
        },
      },
    ],
  };
}

function renderFieldError(key) {
  if (!draft.errors[key]) return '';
  return `<span class="field-error" role="alert">${draft.errors[key]}</span>`;
}

export function renderApplyPage() {
  const bn = state.lang === 'bn';
  const paramFlow = state.routeParams.get('flow');
  if (paramFlow && (paramFlow === 'correction' || paramFlow === 'duplicate') && paramFlow !== draft.flow && draft.step === 1 && !draft.submittedRecord) {
    draft.flow = paramFlow;
  }

  const feeData = calculateApplicationFee(draft.flow, draft);
  const checklist = getRequiredChecklist(draft.flow, draft);

  const stepsMeta = [
    { num: 1, label: { bn: '১. সেবা ও পরীক্ষার্থী তথ্য', en: '1. Service & Student Info' } },
    { num: 2, label: { bn: '২. বিবরণ ও ফি হিসাব', en: '2. Details & Fee Calc' } },
    { num: 3, label: { bn: '৩. কাগজপত্র চেকলিস্ট', en: '3. Document Checklist' } },
    { num: 4, label: { bn: '৪. পর্যালোচনা ও জমা', en: '4. Review & Receipt' } },
  ];

  return `
    <div class="container">
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <a href="#/home" data-apply-nav="home">${t('nav.home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t('nav.apply')}</span>
      </nav>

      <div class="section-header" style="margin-top:0;">
        <h1 style="margin:0;">${t('nav.apply')}</h1>
      </div>
      <p class="section-lead">
        ${bn
          ? 'আবেদন দাখিলের পূর্বে প্রতিটি ধাপে তথ্য যাচাই ও প্রদেয় সোনালী সেবা ফি স্বয়ংক্রিয়ভাবে হিসাব করা হবে।'
          : 'Complete all steps below with built-in input validation, transparent Sonali Seba fee calculation, and instant tracking ID generation.'}
      </p>

      ${
        !draft.submittedRecord
          ? `
        <div class="tab-bar no-print" role="group" aria-label="${bn ? 'আবেদনের ধরন নির্বাচন' : 'Select application workflow'}">
          <button
            type="button"
            class="tab-btn"
            data-flow-switch="correction"
            aria-pressed="${draft.flow === 'correction'}"
          >${bn ? 'নাম, পিতা-মাতার নাম ও বয়স সংশোধন' : 'Name, Parent & Age Correction'}</button>
          <button
            type="button"
            class="tab-btn"
            data-flow-switch="duplicate"
            aria-pressed="${draft.flow === 'duplicate'}"
          >${bn ? 'দ্বিনকল (ডুপ্লিকেট) সনদ ও নম্বরপত্র' : 'Duplicate Certificate & Transcript'}</button>
        </div>
      `
          : ''
      }

      <ol class="stepper no-print" aria-label="${bn ? 'আবেদনের ধাপসমূহ' : 'Application steps'}">
        ${stepsMeta
          .map((s) => {
            const cls =
              draft.submittedRecord || s.num < draft.step
                ? 'is-done'
                : s.num === draft.step
                ? 'is-active'
                : '';
            return `<li class="step-item ${cls}" ${s.num === draft.step && !draft.submittedRecord ? 'aria-current="step"' : ''}>${pick(s.label)}</li>`;
          })
          .join('')}
      </ol>

      ${
        draft.submittedRecord
          ? renderReceiptView(draft.submittedRecord, feeData)
          : `
        <div class="split-layout">
          <form id="apply-step-form" class="panel" novalidate>
            ${draft.step === 1 ? renderStep1(bn) : ''}
            ${draft.step === 2 ? renderStep2(bn) : ''}
            ${draft.step === 3 ? renderStep3(bn, checklist) : ''}
            ${draft.step === 4 ? renderStep4(bn, feeData) : ''}

            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap: var(--sp-3); margin-top: var(--sp-6); padding-top: var(--sp-4); border-top: 1px solid var(--border-light);">
              <div>
                ${
                  draft.step > 1
                    ? `<button type="button" class="btn btn-quiet" id="apply-prev-btn">${t('common.back')}</button>`
                    : ''
                }
              </div>
              <div style="display:flex; gap: var(--sp-2); flex-wrap:wrap;">
                ${
                  draft.step < 4
                    ? `<button type="submit" class="btn btn-primary">${t('common.next')}</button>`
                    : `<button type="submit" class="btn btn-primary">${t('common.submit')}</button>`
                }
              </div>
            </div>
          </form>

          <aside class="fee-summary-box" aria-labelledby="fee-calc-heading">
            <h2 id="fee-calc-heading" style="font-size: var(--text-lg); margin-bottom: var(--sp-3);">
              ${bn ? 'প্রদেয় ফি ও সময়সীমা হিসাব' : 'Live Fee & SLA Summary'}
            </h2>
            <div>
              ${feeData.items
                .map(
                  (item) => `
                <div class="fee-row">
                  <span>${pick(item.label)}</span>
                  <span class="mono">${localizeNum(item.amount)} ${t('common.bdt')}</span>
                </div>
              `
                )
                .join('')}
              <div class="fee-row">
                <span>${bn ? 'সর্বমোট প্রদেয় ফি' : 'Total Payable'}</span>
                <span class="mono">${localizeNum(feeData.total)} ${t('common.bdt')}</span>
              </div>
            </div>

            <div style="margin-top: var(--sp-4); padding-top: var(--sp-3); border-top: 1px solid var(--border-strong); font-size: var(--text-xs); color: var(--ink-secondary);">
              <p style="margin-bottom: var(--sp-1);">
                <strong>${t('common.slaLabel')}:</strong> ${localizeNum(feeData.slaDays)} ${t('common.workingDays')}
              </p>
              <p style="margin-bottom: 0;">
                <strong>${t('common.channelLabel')}:</strong> ${t('common.channelValue')}
              </p>
            </div>
          </aside>
        </div>
      `
      }
    </div>
  `;
}

function renderStep1(bn) {
  return `
    <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-4);">
      ${bn ? 'ধাপ ১: পরীক্ষার্থীর পরিচিতি ও পরীক্ষার তথ্য' : 'Step 1: Examinee Identity & Exam Details'}
    </h2>
    <div class="form-grid">
      <div class="field-group field-group--full">
        <label for="f-applicantName" class="field-label">
          ${bn ? 'শিক্ষার্থী / আবেদনকারীর পূর্ণ নাম' : 'Student / Applicant Full Name'} <span class="field-req">*</span>
        </label>
        <input id="f-applicantName" name="applicantName" type="text" class="field-input" value="${draft.applicantName.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: মো. রাফিউজ্জামান' : 'Your full name as registered'}" aria-invalid="${Boolean(draft.errors.applicantName)}">
        ${renderFieldError('applicantName')}
      </div>

      <div class="field-group">
        <label for="f-exam" class="field-label">${bn ? 'পরীক্ষার নাম' : 'Examination'} <span class="field-req">*</span></label>
        <select id="f-exam" name="exam" class="field-select">
          ${EXAM_LEVELS.map((ex) => `<option value="${ex.id}" ${draft.exam === ex.id ? 'selected' : ''}>${pick(ex.label)}</option>`).join('')}
        </select>
      </div>

      <div class="field-group">
        <label for="f-year" class="field-label">${bn ? 'পাসের / নিবন্ধনের বছর' : 'Passing / Exam Year'} <span class="field-req">*</span></label>
        <select id="f-year" name="year" class="field-select">
          ${['2026', '2025', '2024', '2023', '2022', '2021', '2020'].map((yr) => `<option value="${yr}" ${draft.year === yr ? 'selected' : ''}>${localizeNum(yr)}</option>`).join('')}
        </select>
      </div>

      <div class="field-group">
        <label for="f-roll" class="field-label">${bn ? 'রোল নম্বর (৬ অঙ্ক)' : 'Roll Number (6 digits)'} <span class="field-req">*</span></label>
        <input id="f-roll" name="roll" type="text" inputmode="numeric" maxlength="6" class="field-input mono" value="${draft.roll}" placeholder="142890" aria-invalid="${Boolean(draft.errors.roll)}">
        ${renderFieldError('roll')}
      </div>

      <div class="field-group">
        <label for="f-regNo" class="field-label">${bn ? 'রেজিস্ট্রেশন নম্বর (১০ অঙ্ক)' : 'Registration Number (10 digits)'} <span class="field-req">*</span></label>
        <input id="f-regNo" name="regNo" type="text" inputmode="numeric" maxlength="10" class="field-input mono" value="${draft.regNo}" placeholder="2110548291" aria-invalid="${Boolean(draft.errors.regNo)}">
        ${renderFieldError('regNo')}
      </div>

      <div class="field-group">
        <label for="f-institution" class="field-label">${bn ? 'শিক্ষাপ্রতিষ্ঠানের নাম বা EIIN' : 'Institution Name or EIIN'} <span class="field-req">*</span></label>
        <input id="f-institution" name="institution" type="text" class="field-input" value="${draft.institution.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: ঢাকা কলেজ (108214)' : 'e.g., Dhaka College (108214)'}" aria-invalid="${Boolean(draft.errors.institution)}">
        ${renderFieldError('institution')}
      </div>

      <div class="field-group">
        <label for="f-mobile" class="field-label">${bn ? 'সক্রিয় মোবাইল নম্বর (এসএমএস সতর্কতার জন্য)' : 'Mobile Number (for SMS alerts)'} <span class="field-req">*</span></label>
        <input id="f-mobile" name="mobile" type="tel" inputmode="tel" maxlength="11" class="field-input mono" value="${draft.mobile}" placeholder="017XXXXXXXX" aria-invalid="${Boolean(draft.errors.mobile)}">
        ${renderFieldError('mobile')}
      </div>
    </div>
  `;
}

function renderStep2(bn) {
  if (draft.flow === 'correction') {
    return `
      <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-4);">
        ${bn ? 'ধাপ ২: সংশোধনের ধরন ও তথ্য বিবরণ' : 'Step 2: Correction Type & Details'}
      </h2>
      <div class="form-grid">
        <div class="field-group field-group--full">
          <label for="f-correctionType" class="field-label">${bn ? 'কোন তথ্য সংশোধন করতে চান' : 'Correction Category'} <span class="field-req">*</span></label>
          <select id="f-correctionType" name="correctionType" class="field-select">
            ${CORRECTION_TYPES.map((ct) => `<option value="${ct.id}" ${draft.correctionType === ct.id ? 'selected' : ''}>${pick(ct.label)} (${localizeNum(ct.boardFee + ct.portalCharge)} ${t('common.bdt')})</option>`).join('')}
          </select>
        </div>

        <div class="field-group">
          <label for="f-currentText" class="field-label">${bn ? 'বর্তমান নথিতে লিখিত তথ্য (ভুল)' : 'Currently Recorded Value (Incorrect)'} <span class="field-req">*</span></label>
          <input id="f-currentText" name="currentText" type="text" class="field-input" value="${draft.currentText.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: MD. RAFIUZZAMAN' : 'Existing value on certificate'}" aria-invalid="${Boolean(draft.errors.currentText)}">
          ${renderFieldError('currentText')}
        </div>

        <div class="field-group">
          <label for="f-requestedText" class="field-label">${bn ? 'প্রার্থিত সঠিক তথ্য' : 'Requested Corrected Value'} <span class="field-req">*</span></label>
          <input id="f-requestedText" name="requestedText" type="text" class="field-input" value="${draft.requestedText.replace(/"/g, '&quot;')}" placeholder="${bn ? 'জন্ম নিবন্ধন/NID অনুযায়ী' : 'Value matching NID/Birth Certificate'}" aria-invalid="${Boolean(draft.errors.requestedText)}">
          ${renderFieldError('requestedText')}
        </div>

        <div class="field-group field-group--full">
          <label for="f-correctionReason" class="field-label">${bn ? 'ভুল হওয়ার কারণ ও প্রমাণক বিবরণ' : 'Reason for Discrepancy & Supporting Basis'} <span class="field-req">*</span></label>
          <textarea id="f-correctionReason" name="correctionReason" class="field-textarea" placeholder="${bn ? 'উদাহরণ: ভর্তি রেজিস্টারে বানান সঠিক ছিল, কম্পিউটার এন্ট্রির সময় টাইপিং ভুল হয়েছে...' : 'Explain how the error occurred and which official record confirms it...'}" aria-invalid="${Boolean(draft.errors.correctionReason)}">${draft.correctionReason}</textarea>
          ${renderFieldError('correctionReason')}
        </div>
      </div>
    `;
  }

  return `
    <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-4);">
      ${bn ? 'ধাপ ২: দ্বিনকল নথি ও থানা জিডি বিবরণ' : 'Step 2: Duplicate Document & Police GD Details'}
    </h2>
    <div class="form-grid">
      <div class="field-group">
        <label for="f-documentType" class="field-label">${bn ? 'প্রয়োজনীয় নথির ধরন' : 'Document Type'} <span class="field-req">*</span></label>
        <select id="f-documentType" name="documentType" class="field-select">
          ${DUPLICATE_DOC_TYPES.map((dt) => `<option value="${dt.id}" ${draft.documentType === dt.id ? 'selected' : ''}>${pick(dt.label)} (${localizeNum(dt.baseFee)} ${t('common.bdt')})</option>`).join('')}
        </select>
      </div>

      <div class="field-group">
        <label for="f-urgency" class="field-label">${bn ? 'প্রক্রিয়াকরণের গতি' : 'Processing Speed'} <span class="field-req">*</span></label>
        <select id="f-urgency" name="urgency" class="field-select">
          ${URGENCY_OPTIONS.map((ur) => `<option value="${ur.id}" ${draft.urgency === ur.id ? 'selected' : ''}>${pick(ur.label)}</option>`).join('')}
        </select>
      </div>

      <div class="field-group">
        <label for="f-gdNumber" class="field-label">${bn ? 'থানার জিডি (GD) নম্বর ও তারিখ' : 'Police GD Number & Date'} <span class="field-req">*</span></label>
        <input id="f-gdNumber" name="gdNumber" type="text" class="field-input" value="${draft.gdNumber.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: GD-842 (১২/১১/২০২৬)' : 'e.g., GD-842 (2026-11-12)'}" aria-invalid="${Boolean(draft.errors.gdNumber)}">
        ${renderFieldError('gdNumber')}
      </div>

      <div class="field-group">
        <label for="f-policeStation" class="field-label">${bn ? 'থানার নাম' : 'Police Station'} <span class="field-req">*</span></label>
        <input id="f-policeStation" name="policeStation" type="text" class="field-input" value="${draft.policeStation.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: লালবাগ থানা, ঢাকা' : 'e.g., Lalbagh Police Station, Dhaka'}" aria-invalid="${Boolean(draft.errors.policeStation)}">
        ${renderFieldError('policeStation')}
      </div>

      <div class="field-group field-group--full">
        <label for="f-newspaperName" class="field-label">${bn ? 'হারানো বিজ্ঞপ্তি প্রকাশিত পত্রিকার নাম ও তারিখ' : 'Newspaper Name & Publication Date'} <span class="field-req">*</span></label>
        <input id="f-newspaperName" name="newspaperName" type="text" class="field-input" value="${draft.newspaperName.replace(/"/g, '&quot;')}" placeholder="${bn ? 'যেমন: দৈনিক ইত্তেফাক, ১৫/১১/২০২৬' : 'e.g., The Daily Ittefaq, 15/11/2026'}" aria-invalid="${Boolean(draft.errors.newspaperName)}">
        ${renderFieldError('newspaperName')}
      </div>
    </div>
  `;
}

function renderStep3(bn, checklist) {
  return `
    <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-2);">
      ${bn ? 'ধাপ ৩: প্রয়োজনীয় কাগজপত্র নিশ্চিতকরণ' : 'Step 3: Mandatory Document Checklist'}
    </h2>
    <p style="font-size: var(--text-sm); color: var(--ink-secondary); margin-bottom: var(--sp-4);">
      ${bn
        ? 'অসম্পূর্ণ কাগজপত্রের কারণে আবেদন বাতিল হওয়া রোধ করতে নিচের প্রতিটি শর্ত পূরণ নিশ্চিত করুন।'
        : 'Confirm that each required supporting document is ready to avoid rejection at institution or board review.'}
    </p>
    ${draft.errors.checklist ? `<div class="civic-banner civic-banner--error" role="alert"><span>${draft.errors.checklist}</span></div>` : ''}
    <div style="display:flex; flex-direction:column; gap: var(--sp-3);">
      ${checklist
        .map(
          (item) => `
        <label class="checklist-item" for="${item.id}">
          <input type="checkbox" id="${item.id}" data-doc-check="${item.id}" ${draft.checkedDocs[item.id] ? 'checked' : ''}>
          <span style="font-size: var(--text-sm);">${pick(item.label)}</span>
        </label>
      `
        )
        .join('')}
    </div>
  `;
}

function renderStep4(bn, feeData) {
  const corrObj = CORRECTION_TYPES.find((c) => c.id === draft.correctionType);
  const docObj = DUPLICATE_DOC_TYPES.find((d) => d.id === draft.documentType);

  return `
    <h2 style="font-size: var(--text-xl); margin-bottom: var(--sp-3);">
      ${bn ? 'ধাপ ৪: আবেদন পর্যালোচনা ও চূড়ান্ত দাখিল' : 'Step 4: Review & Submit Application'}
    </h2>
    <div class="table-wrap" style="margin-bottom: var(--sp-4);">
      <table class="civic-table">
        <tbody>
          <tr>
            <th>${bn ? 'সেবার ধরন' : 'Application Type'}</th>
            <td>${draft.flow === 'correction' ? pick(corrObj.label) : pick(docObj.label)}</td>
          </tr>
          <tr>
            <th>${bn ? 'আবেদনকারীর নাম' : 'Applicant Name'}</th>
            <td>${draft.applicantName}</td>
          </tr>
          <tr>
            <th>${bn ? 'পরীক্ষা, বছর, রোল ও রেজি.' : 'Exam, Year, Roll & Reg'}</th>
            <td class="mono">${draft.exam} ${draft.year} | Roll: ${draft.roll} | Reg: ${draft.regNo}</td>
          </tr>
          <tr>
            <th>${bn ? 'প্রতিষ্ঠান ও মোবাইল' : 'Institution & Mobile'}</th>
            <td>${draft.institution} (<span class="mono">${draft.mobile}</span>)</td>
          </tr>
          ${
            draft.flow === 'correction'
              ? `
            <tr>
              <th>${bn ? 'সংশোধন পরিবর্তন' : 'Requested Change'}</th>
              <td><strong>${draft.currentText}</strong> -> <strong style="color: var(--civic-primary);">${draft.requestedText}</strong></td>
            </tr>
          `
              : `
            <tr>
              <th>${bn ? 'থানা জিডি ও পত্রিকা' : 'GD & Newspaper'}</th>
              <td>${draft.gdNumber}, ${draft.policeStation} (${draft.newspaperName})</td>
            </tr>
          `
          }
          <tr>
            <th>${bn ? 'মোট সোনালী সেবা ফি' : 'Total Sonali Seba Fee'}</th>
            <td><strong class="mono">${localizeNum(feeData.total)} ${t('common.bdt')}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p style="font-size: var(--text-xs); color: var(--ink-muted); margin-bottom:0;">
      ${bn
        ? 'জমা দেওয়ার সাথে সাথে একটি ট্র্যাকিং আইডি ও সোনালী সেবা চালান নম্বর তৈরি হবে, যা আবেদন ট্র্যাকিং পাতায় তাৎক্ষণিক যাচাই করা যাবে।'
        : 'Submitting generates an instant Tracking ID and Sonali Seba challan reference saved locally for live verification in the Application Tracker.'}
    </p>
  `;
}

function renderReceiptView(record) {
  const bn = state.lang === 'bn';
  return `
    <div class="panel printable-sheet" aria-live="polite">
      <div class="print-only-header">
        <strong>${t('siteTitle')}</strong><br>
        <span>${bn ? 'অনলাইন আবেদন দাখিলের প্রাপ্তি স্বীকারপত্র' : 'Online Application Acknowledgment Receipt'}</span>
      </div>

      <div class="civic-banner civic-banner--success no-print">
        <span>
          ${bn
            ? 'আপনার আবেদনটি সফলভাবে নিবন্ধিত হয়েছে এবং আবেদন ট্র্যাকিং সিস্টেমে সংরক্ষিত হয়েছে।'
            : 'Application successfully registered and saved to the Application Tracker.'}
        </span>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap: var(--sp-3); margin-bottom: var(--sp-4);">
        <div>
          <span style="font-size: var(--text-xs); color: var(--ink-muted);">${bn ? 'ট্র্যাকিং আইডি' : 'Tracking ID'}</span>
          <h2 class="mono" style="margin:0; color: var(--civic-primary); font-size: var(--text-2xl);">${record.trackingId}</h2>
        </div>
        <span class="tag tag--amber">${pick(record.statusLabel)}</span>
      </div>

      <div class="table-wrap" style="margin-bottom: var(--sp-4);">
        <table class="civic-table">
          <tbody>
            <tr>
              <th>${bn ? 'সেবার নাম' : 'Service'}</th>
              <td>${pick(record.serviceType)}</td>
            </tr>
            <tr>
              <th>${bn ? 'আবেদনকারী' : 'Applicant'}</th>
              <td>${record.applicantName}</td>
            </tr>
            <tr>
              <th>${bn ? 'রোল ও প্রতিষ্ঠান' : 'Roll & Institution'}</th>
              <td><span class="mono">${record.roll}</span> | ${record.institution}</td>
            </tr>
            <tr>
              <th>${bn ? 'সোনালী সেবা চালান নম্বর' : 'Sonali Seba Challan Ref'}</th>
              <td class="mono">${record.challanNo}</td>
            </tr>
            <tr>
              <th>${bn ? 'প্রদেয় মোট ফি' : 'Total Fee'}</th>
              <td><strong class="mono">${localizeNum(record.feePaid)} ${t('common.bdt')}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="no-print" style="display:flex; flex-wrap:wrap; gap: var(--sp-3);">
        <button type="button" class="btn btn-primary" id="receipt-track-btn" data-track-id="${record.trackingId}">
          ${bn ? 'ট্র্যাকারে অবস্থা দেখুন' : 'Track This Application'}
        </button>
        <button type="button" class="btn btn-secondary" id="receipt-print-btn">${t('common.print')}</button>
        <button type="button" class="btn btn-quiet" id="receipt-new-btn">
          ${bn ? 'নতুন আবেদন শুরু করুন' : 'Start Another Application'}
        </button>
      </div>
    </div>
  `;
}

export function bindApplyPageEvents(container) {
  container.querySelectorAll('[data-apply-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-apply-nav'));
    });
  });

  container.querySelectorAll('[data-flow-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFlow = btn.getAttribute('data-flow-switch');
      resetDraftForFlow(nextFlow);
      navigate('apply', { flow: nextFlow }, { preserveScroll: true });
    });
  });

  const form = container.querySelector('#apply-step-form');
  if (form) {
    // Sync inputs live into draft
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.type === 'checkbox') {
          const checkId = el.getAttribute('data-doc-check');
          if (checkId) draft.checkedDocs[checkId] = el.checked;
        } else if (el.name) {
          draft[el.name] = el.value;
        }
      });

      el.addEventListener('change', () => {
        if (el.type === 'checkbox') {
          const checkId = el.getAttribute('data-doc-check');
          if (checkId) draft.checkedDocs[checkId] = el.checked;
        } else if (el.name) {
          draft[el.name] = el.value;
          // Re-render when fee-affecting selects change so live fee summary updates immediately
          if (['correctionType', 'documentType', 'urgency'].includes(el.name)) {
            navigate('apply', { flow: draft.flow }, { preserveScroll: true });
          }
        }
      });
    });

    const prevBtn = form.querySelector('#apply-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        draft.errors = {};
        draft.step = Math.max(1, draft.step - 1);
        navigate('apply', { flow: draft.flow }, { preserveScroll: true });
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(draft.step)) {
        navigate('apply', { flow: draft.flow }, { preserveScroll: true });
        return;
      }
      if (draft.step < 4) {
        draft.step += 1;
        navigate('apply', { flow: draft.flow }, { preserveScroll: true });
      } else {
        const record = buildSubmissionRecord();
        draft.submittedRecord = record;
        addSubmittedApplication(record);
      }
    });
  }

  const trackBtn = container.querySelector('#receipt-track-btn');
  if (trackBtn) {
    trackBtn.addEventListener('click', () => {
      const id = trackBtn.getAttribute('data-track-id');
      navigate('tracker', { id });
    });
  }

  const printBtn = container.querySelector('#receipt-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const newBtn = container.querySelector('#receipt-new-btn');
  if (newBtn) {
    newBtn.addEventListener('click', () => {
      draft.submittedRecord = null;
      draft.step = 1;
      draft.checkedDocs = {};
      draft.errors = {};
      navigate('apply', { flow: draft.flow });
    });
  }
}
