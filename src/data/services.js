/**
 * Structured Service Directory & Sample Institution Registry (EIIN)
 * Separated cleanly into Students & Guardians, Institutions (EIIN), and Teachers/Examiners.
 */

export const AUDIENCE_GROUPS = [
  {
    id: 'students',
    label: { bn: 'শিক্ষার্থী ও অভিভাবক', en: 'Students & Guardians' },
    desc: {
      bn: 'ফলাফল, নাম/বয়স সংশোধন, দ্বিনকল নম্বরপত্র বা সনদ, ই-টিসি এবং পুনঃনিরীক্ষণ সংক্রান্ত সেবা।',
      en: 'Exam results, name/age correction, duplicate transcripts or certificates, e-TC, and re-scrutiny services.',
    },
  },
  {
    id: 'institutions',
    label: { bn: 'শিক্ষাপ্রতিষ্ঠান (EIIN)', en: 'Educational Institutions (EIIN)' },
    desc: {
      bn: 'e-SIF নিবন্ধন, e-FF ফরম পূরণ, প্রতিষ্ঠানের স্বীকৃতি নবায়ন, কমিটি অনুমোদন ও ই-টিসি ছাড়পত্র।',
      en: 'e-SIF registration, e-FF exam form fill-up, recognition renewal, governing body approval, and e-TC endorsement.',
    },
  },
  {
    id: 'teachers',
    label: { bn: 'শিক্ষক ও পরীক্ষক', en: 'Teachers & Examiners' },
    desc: {
      bn: 'e-TIF পরীক্ষক প্যানেল নিবন্ধন, উত্তরপত্র মূল্যায়ন সম্মানী ও কেন্দ্র তত্ত্বাবধান নির্দেশিকা।',
      en: 'e-TIF examiner panel registration, script evaluation honorarium, and exam center supervision guidelines.',
    },
  },
];

export const SERVICES = [
  {
    id: 'name-age-correction',
    audience: 'students',
    title: {
      bn: 'নাম, পিতা-মাতার নাম ও জন্মতারিখ সংশোধন',
      en: 'Name, Parent Name & Date of Birth Correction',
    },
    summary: {
      bn: 'জেএসসি, এসএসসি বা এইচএসসি সনদ ও রেজিস্ট্রেশন কার্ডের ব্যক্তিগত তথ্য সংশোধনের অনলাইন আবেদন।',
      en: 'Online application to correct personal details on JSC, SSC, or HSC registration cards and certificates.',
    },
    eligibility: {
      bn: 'সংশ্লিষ্ট শিক্ষাপ্রতিষ্ঠানের প্রধানের সুপারিশ ও বৈধ জন্ম নিবন্ধন/এনআইডি থাকতে হবে (বয়স সংশোধনের ক্ষেত্রে বোর্ড নির্ধারিত সময়সীমা প্রযোজ্য)।',
      en: 'Requires head of institution recommendation and valid birth certificate or NID (board age-correction time limits apply).',
    },
    documents: {
      bn: [
        'প্রতিষ্ঠান প্রধানের প্রত্যয়নপত্র ও ফরওয়ার্ডিং',
        'অনলাইন জন্ম নিবন্ধন সনদ / জাতীয় পরিচয়পত্র (NID)',
        'সংশোধিতব্য মূল রেজিস্ট্রেশন কার্ড ও প্রবেশপত্রের স্ক্যান কপি',
        'হলফনামা (নোটারি বা প্রথম শ্রেণির ম্যাজিস্ট্রেট) এবং পত্রিকায় বিজ্ঞপ্তি (প্রযোজ্য ক্ষেত্রে)',
      ],
      en: [
        'Attestation and forwarding letter from Head of Institution',
        'Online Birth Registration Certificate or National ID (NID)',
        'Scanned copy of existing Registration Card and Admit Card',
        'First-class Magistrate / Notary affidavit and newspaper notice (where applicable)',
      ],
    },
    fee: { bn: '৫৫৮ থেকে ১,০৫৮ টাকা (পরীক্ষা ও সংশোধনের ধরন অনুযায়ী)', en: 'BDT 558 to 1,058 (by exam level and correction type)' },
    slaDays: 21,
    actionRoute: 'apply',
    actionParams: { flow: 'correction' },
    actionLabel: { bn: 'সংশোধন আবেদন করুন', en: 'Start Correction Request' },
  },
  {
    id: 'duplicate-document',
    audience: 'students',
    title: {
      bn: 'দ্বিনকল (ডুপ্লিকেট) সনদ, নম্বরপত্র ও প্রবেশপত্র উত্তোলন',
      en: 'Duplicate Certificate, Marksheet & Admit Card Request',
    },
    summary: {
      bn: 'হারিয়ে যাওয়া বা নষ্ট হওয়া মূল সনদ, নম্বরপত্র, রেজিস্ট্রেশন কার্ড বা প্রবেশপত্রের দ্বিনকল কপি সংগ্রহ।',
      en: 'Apply for duplicate copies of lost or damaged certificates, academic transcripts, registration cards, or admit cards.',
    },
    eligibility: {
      bn: 'ঢাকা বোর্ড থেকে উত্তীর্ণ বা নিবন্ধিত শিক্ষার্থী (থানায় সাধারণ ডায়েরি ও দৈনিক পত্রিকায় বিজ্ঞপ্তি আবশ্যক)।',
      en: 'Registered or passed students under Dhaka Board (requires Police General Diary and newspaper loss notice).',
    },
    documents: {
      bn: [
        'নিকটস্থ থানায় করা সাধারণ ডায়েরি (GD) কপি',
        'দৈনিক জাতীয় পত্রিকায় হারানো বিজ্ঞপ্তির কপি',
        'সংশ্লিষ্ট শিক্ষাপ্রতিষ্ঠান প্রধানের সত্যায়িত আবেদন ফরম',
        'পূর্ববর্তী পরীক্ষার প্রবেশপত্র/নম্বরপত্রের ফটোকপি (যদি থাকে)',
      ],
      en: [
        'Copy of General Diary (GD) filed at local police station',
        'Newspaper clipping of lost document notice',
        'Application endorsed by Head of Institution',
        'Photocopy of previous Admit Card or Transcript (if available)',
      ],
    },
    fee: { bn: '৫০০ থেকে ১,২০০ টাকা (সাধারণ বা জরুরি সেবা অনুযায়ী)', en: 'BDT 500 to 1,200 (standard or urgent processing)' },
    slaDays: 10,
    actionRoute: 'apply',
    actionParams: { flow: 'duplicate' },
    actionLabel: { bn: 'দ্বিনকল আবেদন করুন', en: 'Request Duplicate Document' },
  },
  {
    id: 'exam-results',
    audience: 'students',
    title: {
      bn: 'এসএসসি ও এইচএসসি পরীক্ষার ফলাফল ও নম্বরপত্র যাচাই',
      en: 'SSC & HSC Exam Result & Marksheet Lookup',
    },
    summary: {
      bn: 'রোল ও রেজিস্ট্রেশন নম্বর দিয়ে বিষয়ভিত্তিক গ্রেডসহ পূর্ণাঙ্গ ফলাফল দেখুন এবং প্রিন্ট করুন।',
      en: 'Look up subject-wise GPA grades using Roll and Registration numbers with print-ready marksheet formatting.',
    },
    eligibility: {
      bn: 'ঢাকা শিক্ষা বোর্ডের অধীনে এসএসসি, এইচএসসি ও সমমান পরীক্ষার সকল পরীক্ষার্থী।',
      en: 'All SSC and HSC examinees under BISE Dhaka.',
    },
    documents: {
      bn: ['পরীক্ষার রোল নম্বর (৬ অঙ্ক)', 'রেজিস্ট্রেশন নম্বর (১০ অঙ্ক)', 'পরীক্ষার বছর ও ধরন'],
      en: ['Exam Roll Number (6 digits)', 'Registration Number (10 digits)', 'Exam Year & Level'],
    },
    fee: { bn: 'বিনামূল্যে', en: 'Free of charge' },
    slaDays: 0,
    actionRoute: 'results',
    actionParams: {},
    actionLabel: { bn: 'ফলাফল দেখুন', en: 'Check Results' },
  },
  {
    id: 'e-tc-transfer',
    audience: 'students',
    title: {
      bn: 'অনলাইন ছাড়পত্র (e-TC / বোর্ড পরিবর্তন BTC)',
      en: 'Electronic Transfer Certificate (e-TC / Board TC)',
    },
    summary: {
      bn: 'নবম থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের এক প্রতিষ্ঠান থেকে অন্য প্রতিষ্ঠানে বা অন্য বোর্ডে অনলাইন ছাড়পত্র।',
      en: 'Online transfer certificate workflow for Class IX to XII students moving between institutions or boards.',
    },
    eligibility: {
      bn: 'বর্তমান ও গন্তব্য উভয় প্রতিষ্ঠানে আসন শূন্যতা ও বিষয়-সমতা থাকতে হবে এবং উভয় প্রতিষ্ঠান প্রধানের অনলাইন ছাড়পত্র প্রয়োজন।',
      en: 'Requires seat availability and subject parity at target institution plus online endorsement from both heads.',
    },
    documents: {
      bn: [
        'বর্তমান প্রতিষ্ঠানের রেজিস্ট্রেশন তথ্য ও শেষ বেতন রশিদ',
        'গন্তব্য প্রতিষ্ঠানের আসন খালি থাকার সম্মতি',
      ],
      en: [
        'Current institution registration record and fee clearance',
        'Target institution seat availability confirmation',
      ],
    },
    fee: { bn: '৭০০ টাকা (সোনালী সেবা)', en: 'BDT 700 (Sonali Seba)' },
    slaDays: 7,
    actionRoute: 'tracker',
    actionParams: { id: 'DHK-2026-4108' },
    actionLabel: { bn: 'নমুনা e-TC ট্র্যাকিং দেখুন', en: 'View Sample e-TC Tracking' },
  },
  {
    id: 'esif-registration',
    audience: 'institutions',
    title: {
      bn: 'e-SIF শিক্ষার্থী নিবন্ধন ও ডেটা সংশোধন (EIIN লগইন)',
      en: 'e-SIF Student Registration & Batch Entry (EIIN)',
    },
    summary: {
      bn: 'নবম ও একাদশ শ্রেণির শিক্ষার্থীদের ডিজিটাল রেজিস্ট্রেশন ফরম (e-SIF) পূরণ, ছবি আপলোড ও বিষয় নির্ধারণ।',
      en: 'Electronic Student Information Form (e-SIF) registration, photo upload, and subject mapping for Class IX and XI.',
    },
    eligibility: {
      bn: 'ঢাকা শিক্ষা বোর্ড কর্তৃক পাঠদানের অনুমতি ও EIIN প্রাপ্ত মাধ্যমিক ও উচ্চমাধ্যমিক প্রতিষ্ঠান।',
      en: 'Secondary and higher secondary institutions with active BISE Dhaka recognition and EIIN.',
    },
    documents: {
      bn: [
        'প্রতিষ্ঠানের ৬ অঙ্কের EIIN ও অনুমোদিত পাসওয়ার্ড',
        'ভর্তিকৃত শিক্ষার্থীদের জেএসসি/এসএসসি মূল নম্বরপত্র ও ছবি',
        'সোনালী সেবা পেমেন্ট রশিদ',
      ],
      en: [
        'Institution 6-digit EIIN and authorized credentials',
        'Prior JSC/SSC transcript records and student photographs',
        'Sonali Seba payment receipt',
      ],
    },
    fee: { bn: 'বোর্ড নির্ধারিত রেজিস্ট্রেশন ফি', en: 'As per annual board registration schedule' },
    slaDays: 5,
    actionRoute: 'services',
    actionParams: { eiinModal: 'open' },
    actionLabel: { bn: 'EIIN যাচাই প্যানেল খুলুন', en: 'Open EIIN Verification' },
  },
  {
    id: 'eff-form-fillup',
    audience: 'institutions',
    title: {
      bn: 'e-FF পরীক্ষার ফরম পূরণ ও প্রবেশপত্র ডাউনলোড',
      en: 'e-FF Exam Form Fill-Up & Admit Card Download',
    },
    summary: {
      bn: 'এসএসসি ও এইচএসসি পরীক্ষার্থীদের সম্ভাব্য তালিকা যাচাই, অনলাইন ফরম পূরণ এবং কেন্দ্রওয়ারি প্রবেশপত্র সংগ্রহ।',
      en: 'Probable list verification, online SSC/HSC form fill-up, and batch admit card distribution.',
    },
    eligibility: {
      bn: 'নির্বাচনী (Test) পরীক্ষায় উত্তীর্ণ ও ৭৫% উপস্থিতি সম্পন্ন নিয়মিত/অনিয়মিত পরীক্ষার্থীদের জন্য প্রতিষ্ঠান কর্তৃক প্রযোজ্য।',
      en: 'Submitted by institutions for eligible regular and irregular examinees who passed Test exams.',
    },
    documents: {
      bn: ['EIIN প্যানেল থেকে চূড়ান্ত পরীক্ষার্থী তালিকা', 'সোনালী সেবায় সম্মিলিত পরীক্ষার ফি পরিশোধের চালান'],
      en: ['Final examinee list from EIIN portal', 'Consolidated Sonali Seba exam fee challan'],
    },
    fee: { bn: 'বিভাগ অনুযায়ী (বিজ্ঞান/মানবিক/ব্যবসায়)', en: 'Varies by Academic Group (Science/Humanities/Business)' },
    slaDays: 3,
    actionRoute: 'notices',
    actionParams: { category: 'ssc' },
    actionLabel: { bn: 'ফরম পূরণের বিজ্ঞপ্তি দেখুন', en: 'View Form Fill-up Notices' },
  },
  {
    id: 'governing-body',
    audience: 'institutions',
    title: {
      bn: 'ম্যানেজিং কমিটি / গভর্নিং বডি ও পাঠদান স্বীকৃতি নবায়ন',
      en: 'Managing Committee / Governing Body & Recognition Renewal',
    },
    summary: {
      bn: 'বেসরকারি বিদ্যালয় ও কলেজের নিয়মিত/অ্যাডহক কমিটি অনুমোদন এবং পাঠদান স্বীকৃতির মেয়াদ বৃদ্ধি।',
      en: 'Approval of regular/ad-hoc managing committees and renewal of academic recognition for private institutions.',
    },
    eligibility: {
      bn: 'বোর্ড নীতিমালা অনুযায়ী গঠিত নির্বাচন/মনোনয়ন কাগজপত্রসহ প্রতিষ্ঠান প্রধান বা প্রিজাইডিং অফিসারের মাধ্যমে দাখিল।',
      en: 'Submitted by Head of Institution or Presiding Officer with complete election and resolution records.',
    },
    documents: {
      bn: [
        'সর্বশেষ অনুমোদিত কমিটির কপি ও রেজুলেশন',
        'প্রিজাইডিং অফিসারের নির্বাচনী ফলাফল প্রতিবেদন',
        'প্রতিষ্ঠানের অডিট ও ব্যাংক হিসাব বিবরণী',
      ],
      en: [
        'Copy of previous approved committee and meeting resolutions',
        'Presiding officer election outcome report',
        'Institution audit and bank account verification',
      ],
    },
    fee: { bn: '২,৫০০ থেকে ৫,০০০ টাকা', en: 'BDT 2,500 to 5,000' },
    slaDays: 30,
    actionRoute: 'charter',
    actionParams: {},
    actionLabel: { bn: 'চার্টার ও সময়সীমা দেখুন', en: 'View Charter & SLA' },
  },
  {
    id: 'etif-examiner',
    audience: 'teachers',
    title: {
      bn: 'e-TIF শিক্ষক তথ্য ফরম ও পরীক্ষক/প্রধান পরীক্ষক প্যানেল',
      en: 'e-TIF Teacher Information Form & Examiner Panel',
    },
    summary: {
      bn: 'এমপিওভুক্ত ও স্বীকৃত প্রতিষ্ঠানের শিক্ষকদের অনলাইন তথ্য হালনাগাদ এবং বোর্ড পরীক্ষক ও নিরীক্ষক তালিকাভুক্তি।',
      en: 'Online teacher profile update (e-TIF) and empanelment as board script examiner or head examiner.',
    },
    eligibility: {
      bn: 'সংশ্লিষ্ট বিষয়ে ন্যূনতম ৩ বছরের পাঠদানের অভিজ্ঞতাসম্পন্ন অনুমোদিত শিক্ষক।',
      en: 'Approved subject teachers with a minimum of 3 years of teaching experience.',
    },
    documents: {
      bn: [
        'নিয়োগপত্র ও যোগদানপত্রের সত্যায়িত কপি',
        'এনটিআরসিএ নিবন্ধন / এমপিও শীটের কপি',
        'প্রতিষ্ঠান প্রধান কর্তৃক e-TIF অনুমোদন',
      ],
      en: [
        'Attested appointment and joining letters',
        'NTRCA registration or MPO sheet copy',
        'Online e-TIF verification by Head of Institution',
      ],
    },
    fee: { bn: 'বিনামূল্যে', en: 'Free of charge' },
    slaDays: 14,
    actionRoute: 'services',
    actionParams: { eiinModal: 'open' },
    actionLabel: { bn: 'EIIN প্রতিষ্ঠান যাচাই করুন', en: 'Verify Institution EIIN' },
  },
  {
    id: 'examiner-remuneration',
    audience: 'teachers',
    title: {
      bn: 'উত্তরপত্র মূল্যায়ন সম্মানী ও বিল ট্র্যাকিং',
      en: 'Script Evaluation Honorarium & Billing Guidelines',
    },
    summary: {
      bn: 'এসএসসি ও এইচএসসি উত্তরপত্র মূল্যায়ন, ব্যবহারিক পরীক্ষা ও কেন্দ্র তত্ত্বাবধানের সম্মানী বিল জমা ও যাচাই।',
      en: 'Submission rules and disbursement tracking for SSC/HSC script evaluation, practical exams, and center duty.',
    },
    eligibility: {
      bn: 'বোর্ড কর্তৃক নিয়োগপ্রাপ্ত পরীক্ষক, প্রধান পরীক্ষক ও কেন্দ্র সচিব।',
      en: 'Board-appointed examiners, head examiners, and center secretaries.',
    },
    documents: {
      bn: [
        'পরীক্ষা নিয়ন্ত্রকের নিয়োগপত্র ও প্রাপ্তি স্বীকার রশিদ',
        'সোনালী ব্যাংক / এমএফএস হিসাব নম্বর ও টিআইএন (প্রযোজ্য ক্ষেত্রে)',
      ],
      en: [
        'Controller of Examinations appointment letter and script receipt',
        'Bank account details and TIN certificate (where applicable)',
      ],
    },
    fee: { bn: 'প্রযোজ্য নয় (বোর্ড কর্তৃক প্রদেয়)', en: 'Not applicable (Disbursed by Board)' },
    slaDays: 45,
    actionRoute: 'notices',
    actionParams: { category: 'admin' },
    actionLabel: { bn: 'হিসাব শাখার বিজ্ঞপ্তি দেখুন', en: 'View Accounts Notices' },
  },
];

export const SAMPLE_EIIN_REGISTRY = [
  {
    eiin: '108214',
    name: { bn: 'ঢাকা কলেজ', en: 'Dhaka College' },
    district: { bn: 'ঢাকা', en: 'Dhaka' },
    thana: { bn: 'নিউমার্কেট', en: 'New Market' },
    level: { bn: 'উচ্চমাধ্যমিক ও স্নাতক', en: 'Higher Secondary & Degree' },
    status: { bn: 'সক্রিয় স্বীকৃতি (নবায়িত)', en: 'Active Recognition (Renewed)' },
    eSifStatus: { bn: 'এইচএসসি ২০২৬-২৭ সক্রিয়', en: 'HSC 2026-27 Open' },
    lastVerified: '2026-10-18',
  },
  {
    eiin: '108155',
    name: { bn: 'ভিকারুননিসা নূন স্কুল অ্যান্ড কলেজ', en: 'Viqarunnisa Noon School & College' },
    district: { bn: 'ঢাকা', en: 'Dhaka' },
    thana: { bn: 'রমনা', en: 'Ramna' },
    level: { bn: 'মাধ্যমিক ও উচ্চমাধ্যমিক', en: 'Secondary & Higher Secondary' },
    status: { bn: 'সক্রিয় স্বীকৃতি (নবায়িত)', en: 'Active Recognition (Renewed)' },
    eSifStatus: { bn: 'এসএসসি ও এইচএসসি সক্রিয়', en: 'SSC & HSC Open' },
    lastVerified: '2026-11-02',
  },
];
