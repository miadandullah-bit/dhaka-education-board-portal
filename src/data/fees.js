/**
 * Official Fee Calculation Rules & Document Checklists
 * Covers Name/Age Correction and Duplicate Document Requests.
 */

export const EXAM_LEVELS = [
  { id: 'SSC', label: { bn: 'এসএসসি (SSC)', en: 'SSC' } },
  { id: 'HSC', label: { bn: 'এইচএসসি (HSC)', en: 'HSC' } },
  { id: 'JSC', label: { bn: 'জেএসসি (JSC)', en: 'JSC' } },
];

export const CORRECTION_TYPES = [
  {
    id: 'student_name_spelling',
    label: { bn: 'শিক্ষার্থীর নামের বানান সংশোধন', en: 'Student Name Spelling Correction' },
    boardFee: 500,
    portalCharge: 58,
    requiresAffidavit: false,
  },
  {
    id: 'parent_name',
    label: { bn: 'পিতা বা মাতার নাম সংশোধন', en: 'Father or Mother Name Correction' },
    boardFee: 500,
    portalCharge: 58,
    requiresAffidavit: false,
  },
  {
    id: 'full_name',
    label: { bn: 'শিক্ষার্থীর পূর্ণ নাম পরিবর্তন', en: 'Full Student Name Change' },
    boardFee: 1000,
    portalCharge: 58,
    requiresAffidavit: true,
  },
  {
    id: 'dob',
    label: { bn: 'জন্মতারিখ / বয়স সংশোধন', en: 'Date of Birth / Age Correction' },
    boardFee: 1000,
    portalCharge: 58,
    requiresAffidavit: true,
  },
];

export const DUPLICATE_DOC_TYPES = [
  {
    id: 'certificate',
    label: { bn: 'মূল সনদপত্র (Original Certificate)', en: 'Original Certificate' },
    baseFee: 600,
  },
  {
    id: 'transcript',
    label: { bn: 'একাডেমিক ট্রান্সক্রিপ্ট / নম্বরপত্র', en: 'Academic Transcript / Marksheet' },
    baseFee: 500,
  },
  {
    id: 'reg_card',
    label: { bn: 'রেজিস্ট্রেশন কার্ড', en: 'Registration Card' },
    baseFee: 400,
  },
  {
    id: 'admit_card',
    label: { bn: 'প্রবেশপত্র (Admit Card)', en: 'Admit Card' },
    baseFee: 400,
  },
];

export const URGENCY_OPTIONS = [
  {
    id: 'standard',
    label: { bn: 'সাধারণ (১০ কর্মদিবস)', en: 'Standard (10 working days)' },
    surcharge: 0,
    slaDays: 10,
  },
  {
    id: 'urgent',
    label: { bn: 'জরুরি (৩ কর্মদিবস)', en: 'Urgent (3 working days)' },
    surcharge: 500,
    slaDays: 3,
  },
];

export function calculateApplicationFee(flow, options = {}) {
  if (flow === 'correction') {
    const corr = CORRECTION_TYPES.find((c) => c.id === options.correctionType) || CORRECTION_TYPES[0];
    const items = [
      {
        label: { bn: 'বোর্ড সংশোধন ফি', en: 'Board Correction Fee' },
        amount: corr.boardFee,
      },
      {
        label: { bn: 'সোনালী সেবা গেটওয়ে চার্জ', en: 'Sonali Seba Processing Charge' },
        amount: corr.portalCharge,
      },
    ];
    return {
      items,
      total: corr.boardFee + corr.portalCharge,
      slaDays: 21,
      requiresAffidavit: corr.requiresAffidavit,
    };
  }

  const doc = DUPLICATE_DOC_TYPES.find((d) => d.id === options.documentType) || DUPLICATE_DOC_TYPES[0];
  const urg = URGENCY_OPTIONS.find((u) => u.id === options.urgency) || URGENCY_OPTIONS[0];
  const portalCharge = 30;
  const items = [
    {
      label: { bn: 'দ্বিনকল নথি ইস্যু ফি', en: 'Duplicate Document Fee' },
      amount: doc.baseFee,
    },
  ];
  if (urg.surcharge > 0) {
    items.push({
      label: { bn: 'জরুরি প্রক্রিয়াকরণ মাশুল', en: 'Urgent Processing Surcharge' },
      amount: urg.surcharge,
    });
  }
  items.push({
    label: { bn: 'সোনালী সেবা চার্জ', en: 'Sonali Seba Charge' },
    amount: portalCharge,
  });

  return {
    items,
    total: doc.baseFee + urg.surcharge + portalCharge,
    slaDays: urg.slaDays,
    requiresAffidavit: false,
  };
}

export function getRequiredChecklist(flow, options = {}) {
  if (flow === 'correction') {
    const corr = CORRECTION_TYPES.find((c) => c.id === options.correctionType) || CORRECTION_TYPES[0];
    const list = [
      {
        id: 'chk_inst_forwarding',
        label: {
          bn: 'সংশ্লিষ্ট শিক্ষাপ্রতিষ্ঠান প্রধানের প্রত্যয়ন ও অনলাইন ফরওয়ার্ডিং প্রস্তুত আছে',
          en: 'Institution Head attestation and forwarding letter is ready',
        },
      },
      {
        id: 'chk_nid_birth',
        label: {
          bn: 'অনলাইন জন্ম নিবন্ধন সনদ বা জাতীয় পরিচয়পত্রের (NID) স্পষ্ট স্ক্যান কপি আছে',
          en: 'Clear scan of Online Birth Registration Certificate or National ID (NID) is ready',
        },
      },
      {
        id: 'chk_reg_admit',
        label: {
          bn: 'বিদ্যমান রেজিস্ট্রেশন কার্ড ও প্রবেশপত্রের কপি সংযুক্ত করা হয়েছে',
          en: 'Existing Registration Card and Admit Card copies are attached',
        },
      },
    ];
    if (corr.requiresAffidavit) {
      list.push({
        id: 'chk_affidavit_news',
        label: {
          bn: 'প্রথম শ্রেণির ম্যাজিস্ট্রেট/নোটারি হলফনামা ও জাতীয় দৈনিকে বিজ্ঞপ্তির কপি আছে',
          en: 'First-class Magistrate/Notary affidavit and national daily newspaper notice copy are ready',
        },
      });
    }
    return list;
  }

  return [
    {
      id: 'chk_gd',
      label: {
        bn: 'নিকটস্থ থানায় দায়েরকৃত সাধারণ ডায়েরির (GD) সত্যায়িত কপি আছে',
        en: 'Certified copy of General Diary (GD) filed at local police station is ready',
      },
    },
    {
      id: 'chk_newspaper',
      label: {
        bn: 'দৈনিক পত্রিকায় নথি হারানোর বিজ্ঞপ্তির মূল কাটিং সংযুক্ত আছে',
        en: 'Newspaper clipping of lost document public notice is ready',
      },
    },
    {
      id: 'chk_head_sign',
      label: {
        bn: 'প্রতিষ্ঠান প্রধানের স্বাক্ষর ও সিলমোহরযুক্ত আবেদন ফরম প্রস্তুত আছে',
        en: 'Application endorsed with Head of Institution signature and official seal is ready',
      },
    },
  ];
}
