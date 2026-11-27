/**
 * Bilingual Translation Core (Bengali / English)
 * Ensures consistent terminology across student, institution, and board workflows.
 */
import { state } from '../state.js';

export const DICTIONARY = {
  bn: {
    siteTitle: 'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকা',
    siteSubtitle: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার | শিক্ষা মন্ত্রণালয়',
    sealMarker: '[দাপ্তরিক সিল]',
    skipToContent: 'মূল বিষয়বস্তুতে যান',
    utilityHelpline: 'হেল্পলাইন: ১৬২২২ (সকাল ৯টা থেকে বিকাল ৪টা)',
    utilityEiInLabel: 'বোর্ড কোড: ১০ | ঢাকা বিভাগ (১৩ জেলা)',
    fontLabel: 'অক্ষরের আকার',
    fontDecrease: 'অক্ষর ছোট করুন (A-)',
    fontReset: 'স্বাভাবিক অক্ষর (A)',
    fontIncrease: 'অক্ষর বড় করুন (A+)',
    langSwitchLabel: 'ভাষা পরিবর্তন',
    menuToggle: 'মেনু',
    closeMenu: 'মেনু বন্ধ করুন',

    nav: {
      home: 'হোম',
      services: 'সেবা নির্দেশিকা',
      apply: 'অনলাইন আবেদন',
      tracker: 'আবেদন ট্র্যাকিং',
      results: 'ফলাফল অনুসন্ধান',
      notices: 'নোটিশ বোর্ড',
      charter: 'সিটিজেন চার্টার',
    },

    search: {
      label: 'দ্রুত সেবা, নোটিশ বা ট্র্যাকিং আইডি খুঁজুন',
      placeholder: 'খুঁজুন: নাম সংশোধন, দ্বিনকল সনদ, DHK-2026-4092, SSC ফলাফল, EIIN...',
      button: 'খুঁজুন',
      clear: 'মুছুন',
      emptyPrompt: 'যেমন: "নাম সংশোধন", "নকল সনদ", "বৃত্তি", "e-TC" বা ট্র্যাকিং আইডি লিখুন।',
      noResults: 'কোনো মিল পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন অথবা সেবা নির্দেশিকা দেখুন।',
      groupServices: 'সেবা',
      groupNotices: 'নোটিশ ও বিজ্ঞপ্তি',
      groupQuickAction: 'দ্রুত প্রবেশি',
      openTrackerWithId: 'ট্র্যাকিং আইডি যাচাই করুন',
    },

    home: {
      heroEyebrow: 'সমন্বিত নাগরিক ও প্রাতিষ্ঠানিক সেবা পোর্টাল (ডেমো সংস্করণ)',
      heroTitle: 'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকা',
      heroDesc: 'শিক্ষার্থী, অভিভাবক, শিক্ষক এবং শিক্ষাপ্রতিষ্ঠানের (EIIN) জন্য একীভূত অনলাইন আবেদন, ফি হিসাব, ফলাফল যাচাই ও স্বচ্ছ আবেদন ট্র্যাকিং ব্যবস্থা।',
      priorityHeading: 'প্রাথমিক নাগরিক ও প্রাতিষ্ঠানিক সেবাসমূহ',
      prioritySub: 'সবচেয়ে বেশি ব্যবহৃত ৪টি সেবায় সরাসরি প্রবেশ করুন। প্রতিটি সেবার নির্ধারিত ফি ও সময়সীমা আগে থেকেই দেখানো হয়েছে।',
      cardResultsTitle: 'পরীক্ষার ফলাফল অনুসন্ধান',
      cardResultsDesc: 'এসএসসি ও এইচএসসি পরীক্ষার ফলাফল এবং বিষয়ভিত্তিক গ্রেডসহ প্রিন্টযোগ্য নম্বরপত্র।',
      cardResultsCta: 'ফলাফল দেখুন',
      cardApplyTitle: 'নাম, বয়স সংশোধন ও দ্বিনকল সনদ',
      cardApplyDesc: 'যোগ্যতা যাচাই, প্রয়োজনীয় কাগজপত্রের তালিকা ও সোনালী সেবা ফি হিসাবসহ অনলাইন আবেদন।',
      cardApplyCta: 'আবেদন শুরু করুন',
      cardTrackerTitle: 'আবেদন অবস্থা ট্র্যাকিং',
      cardTrackerDesc: 'ট্র্যাকিং আইডি দিয়ে প্রতিষ্ঠান যাচাই, সোনালী সেবা পেমেন্ট ও বোর্ড অনুমোদনের ধাপ দেখুন।',
      cardTrackerCta: 'অবস্থা জানুন',
      cardEiInTitle: 'শিক্ষাপ্রতিষ্ঠান (EIIN) প্রবেশ',
      cardEiInDesc: 'e-SIF, e-FF, e-TC এবং প্রতিষ্ঠান কোড (EIIN) ভিত্তিক যাচাই ও অনুমোদন সেবা।',
      cardEiInCta: 'EIIN যাচাই খুলুন',

      audienceHeading: 'কার জন্য কোন সেবা',
      audienceSub: 'আলাদা আলাদা পাতায় খোঁজার ঝামেলা ছাড়াই আপনার প্রযোজ্য শ্রেণি অনুযায়ী সেবা নির্বাচন করুন।',
      latestNoticesHeading: 'সাম্প্রতিক জরুরি নোটিশ ও বিজ্ঞপ্তি',
      viewAllNotices: 'সকল নোটিশ দেখুন',
      charterHighlightHeading: 'সেবা প্রদান প্রতিশ্রুতি (সিটিজেন চার্টার) সারসংক্ষেপ',
      charterHighlightDesc: 'স্বচ্ছ ফি কাঠামো ও নির্ধারিত কর্মদিবসের মধ্যে সেবা প্রদানে ঢাকা শিক্ষা বোর্ড অঙ্গীকারবদ্ধ।',
      viewFullCharter: 'পূর্ণ সিটিজেন চার্টার দেখুন',
      demoNoticeBanner: 'স্বচ্ছতা বিজ্ঞপ্তি: এটি মন্ত্রণালয়ের অনুমোদনের জন্য তৈরি একটি কার্যকর ডেমো পোর্টাল। প্রদর্শিত ফলাফল, ট্র্যাকিং ও নোটিশের তথ্য নমুনা হিসেবে ব্যবহৃত হয়েছে।',
    },

    eiinModal: {
      title: 'শিক্ষাপ্রতিষ্ঠান (EIIN) সেবা ও যাচাই প্যানেল',
      desc: 'ঢাকা বোর্ডের অধিভুক্ত প্রতিষ্ঠানের তথ্য যাচাই করুন (নমুনা EIIN: 108214 অথবা 108155)।',
      inputLabel: '৬ অঙ্কের EIIN নম্বর লিখুন',
      lookupBtn: 'তথ্য দেখুন',
      loading: 'প্রতিষ্ঠানের তথ্য যাচাই করা হচ্ছে...',
      notFound: 'প্রদত্ত EIIN নম্বরের কোনো নমুনা রেকর্ড পাওয়া যায়নি। 108214 বা 108155 দিয়ে চেষ্টা করুন।',
      availablePortals: 'প্রাতিষ্ঠানিক অনলাইন মডিউলসমূহ:',
      goServices: 'প্রাতিষ্ঠানিক সেবা নির্দেশিকায় যান',
    },

    common: {
      loading: 'তথ্য প্রক্রিয়াকরণ হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন...',
      feeLabel: 'সরকারি ফি',
      slaLabel: 'সময়সীমা',
      eligibilityLabel: 'আবেদনের যোগ্যতা',
      docsLabel: 'প্রয়োজনীয় কাগজপত্র',
      channelLabel: 'পেমেন্ট মাধ্যম',
      channelValue: 'সোনালী সেবা (অনলাইন চালান / মোবাইল ব্যাংকিং)',
      close: 'বন্ধ করুন',
      print: 'প্রিন্ট করুন',
      back: 'পূর্বের ধাপে যান',
      next: 'পরবর্তী ধাপ',
      submit: 'আবেদন চূড়ান্ত ও জমা দিন',
      requiredMark: '*',
      demoTag: 'নমুনা তথ্য',
      workingDays: 'কর্মদিবস',
      bdt: 'টাকা',
      viewDetails: 'বিস্তারিত দেখুন',
    },
  },

  en: {
    siteTitle: 'Board of Intermediate and Secondary Education, Dhaka',
    siteSubtitle: 'Government of the People\'s Republic of Bangladesh | Ministry of Education',
    sealMarker: '[OFFICIAL SEAL]',
    skipToContent: 'Skip to main content',
    utilityHelpline: 'Helpline: 16222 (9:00 AM to 4:00 PM)',
    utilityEiInLabel: 'Board Code: 10 | Dhaka Division (13 Districts)',
    fontLabel: 'Text size',
    fontDecrease: 'Decrease text size (A-)',
    fontReset: 'Default text size (A)',
    fontIncrease: 'Increase text size (A+)',
    langSwitchLabel: 'Language selection',
    menuToggle: 'Menu',
    closeMenu: 'Close menu',

    nav: {
      home: 'Home',
      services: 'Service Directory',
      apply: 'Online Application',
      tracker: 'Application Tracker',
      results: 'Exam Results',
      notices: 'Notice Board',
      charter: 'Citizen Charter',
    },

    search: {
      label: 'Search services, notices, or tracking ID',
      placeholder: 'Search: name correction, duplicate certificate, DHK-2026-4092, SSC result, EIIN...',
      button: 'Search',
      clear: 'Clear',
      emptyPrompt: 'Try typing "name correction", "duplicate certificate", "scholarship", "e-TC", or a tracking ID.',
      noResults: 'No matching services or notices found. Try another keyword or browse the Service Directory.',
      groupServices: 'Services',
      groupNotices: 'Notices & Circulars',
      groupQuickAction: 'Direct Action',
      openTrackerWithId: 'Check Tracking ID Status',
    },

    home: {
      heroEyebrow: 'Unified Citizen & Institutional Service Portal (Acceptance Demo)',
      heroTitle: 'Board of Intermediate and Secondary Education, Dhaka',
      heroDesc: 'Unified online applications, transparent Sonali Seba fee calculation, printable exam results, and step-by-step application tracking for students, guardians, teachers, and EIIN institutions.',
      priorityHeading: 'High-Priority Public & Institutional Services',
      prioritySub: 'Direct entry points for the four most requested board workflows, with fees and Citizen Charter timelines displayed upfront.',
      cardResultsTitle: 'Exam Result Lookup',
      cardResultsDesc: 'Look up SSC and HSC results with subject-wise grade breakdown and print-ready marksheet.',
      cardResultsCta: 'Check Exam Results',
      cardApplyTitle: 'Name/Age Correction & Duplicate Document',
      cardApplyDesc: 'Guided application with input validation, document checklist, and Sonali Seba fee preview.',
      cardApplyCta: 'Start Application',
      cardTrackerTitle: 'Application Status Tracker',
      cardTrackerDesc: 'Track institutional forwarding, fee verification, committee review, and collection readiness.',
      cardTrackerCta: 'Track Application',
      cardEiInTitle: 'Institution (EIIN) Access',
      cardEiInDesc: 'Verify EIIN status and access e-SIF, e-FF, and e-TC institutional administrative modules.',
      cardEiInCta: 'Open EIIN Lookup',

      audienceHeading: 'Services Organized by User Role',
      audienceSub: 'Select your role to view exact eligibility criteria, required documents, and official fees without hunting through disconnected links.',
      latestNoticesHeading: 'Recent Urgent Notices & Circulars',
      viewAllNotices: 'View All Notices',
      charterHighlightHeading: 'Citizen Charter (Service Delivery Commitment)',
      charterHighlightDesc: 'Clear service timelines, transparent fee schedules, and accountable grievance redressal.',
      viewFullCharter: 'View Full Citizen Charter',
      demoNoticeBanner: 'Transparency Notice: This is an interactive ministry acceptance prototype. Sample result records, tracking IDs, and circulars are marked as demonstration data.',
    },

    eiinModal: {
      title: 'Educational Institution (EIIN) Access & Verification',
      desc: 'Verify registered institution details under Dhaka Board (Sample EIINs: 108214 or 108155).',
      inputLabel: 'Enter 6-digit EIIN Number',
      lookupBtn: 'Verify EIIN',
      loading: 'Checking institution registry...',
      notFound: 'No sample institution found for that EIIN. Try 108214 or 108155.',
      availablePortals: 'Institutional Online Modules:',
      goServices: 'Open Institution Service Directory',
    },

    common: {
      loading: 'Processing request, please wait...',
      feeLabel: 'Official Fee',
      slaLabel: 'Delivery Timeline',
      eligibilityLabel: 'Eligibility',
      docsLabel: 'Required Documents',
      channelLabel: 'Payment Channel',
      channelValue: 'Sonali Seba (Online Challan / Mobile Banking)',
      close: 'Close',
      print: 'Print',
      back: 'Previous Step',
      next: 'Continue',
      submit: 'Confirm & Submit Application',
      requiredMark: '*',
      demoTag: 'Demo Record',
      workingDays: 'working days',
      bdt: 'BDT',
      viewDetails: 'View Details',
    },
  },
};

/**
 * Retrieve localized string by dot-notation key, e.g. t('nav.home')
 */
export function t(key) {
  const dict = DICTIONARY[state.lang] || DICTIONARY.bn;
  const parts = key.split('.');
  let cur = dict;
  for (const part of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, part)) {
      cur = cur[part];
    } else {
      cur = undefined;
      break;
    }
  }
  if (typeof cur === 'string') return cur;

  // Fallback to English if missing
  let fallback = DICTIONARY.en;
  for (const part of parts) {
    if (fallback && Object.prototype.hasOwnProperty.call(fallback, part)) {
      fallback = fallback[part];
    } else {
      return key;
    }
  }
  return typeof fallback === 'string' ? fallback : key;
}

/**
 * Helper to pick localized field from a { bn, en } object
 */
export function pick(biObj) {
  if (!biObj) return '';
  if (typeof biObj === 'string') return biObj;
  return biObj[state.lang] || biObj.bn || biObj.en || '';
}

/**
 * Convert ASCII digits to Bengali digits when lang === 'bn'
 */
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export function localizeNum(value) {
  const str = String(value);
  if (state.lang !== 'bn') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
