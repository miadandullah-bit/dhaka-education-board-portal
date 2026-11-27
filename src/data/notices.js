/**
 * Categorized Notice & Circular Board Dataset
 * Categories: ssc, hsc, scholarship, admin, tenders
 * Note: Marked clearly as representative demonstration notices.
 */

export const NOTICE_CATEGORIES = [
  { id: 'all', label: { bn: 'সকল নোটিশ', en: 'All Notices' } },
  { id: 'ssc', label: { bn: 'এসএসসি (SSC)', en: 'SSC' } },
  { id: 'hsc', label: { bn: 'এইচএসসি (HSC)', en: 'HSC' } },
  { id: 'scholarship', label: { bn: 'বৃত্তি', en: 'Scholarship' } },
  { id: 'admin', label: { bn: 'প্রশাসনিক ও প্রতিষ্ঠান', en: 'Administrative' } },
  { id: 'tenders', label: { bn: 'অফিস আদেশ ও দরপত্র', en: 'Orders & Tenders' } },
];

export const NOTICES = [
  {
    id: 'NTC-2026-114',
    memoNo: 'ঢাশিবো/পনি/এসএসসি/২০২৬/১১৪',
    category: 'ssc',
    urgent: true,
    date: '2026-11-24',
    fileSize: '215 KB',
    title: {
      bn: '২০২৭ সালের এসএসসি পরীক্ষার অনলাইন ফরম পূরণ (e-FF) সময়সূচি ও ফি নির্ধারণ সংক্রান্ত বিজ্ঞপ্তি',
      en: 'Notice on SSC 2027 Online Form Fill-up (e-FF) Schedule and Official Fee Structure',
    },
    summary: {
      bn: 'নিয়মিত ও অনিয়মিত পরীক্ষার্থীদের জন্য বিলম্ব ফি ছাড়া ফরম পূরণের তারিখ ১০ ডিসেম্বর থেকে ২৪ ডিসেম্বর ২০২৬ পর্যন্ত নির্ধারণ করা হয়েছে।',
      en: 'Form fill-up without late fee for regular and irregular SSC candidates is scheduled from 10 December to 24 December 2026.',
    },
    body: {
      bn: [
        'সংশ্লিষ্ট সকল মাধ্যমিক বিদ্যালয়ের প্রধান শিক্ষক ও কেন্দ্র সচিবগণের অবগতির জন্য জানানো যাচ্ছে যে, ২০২৭ সালের এসএসসি পরীক্ষার অনলাইন ফরম পূরণ (e-FF) কার্যক্রম আগামী ১০ ডিসেম্বর ২০২৬ তারিখ থেকে শুরু হবে।',
        'প্রতিষ্ঠান প্রধানগণ বোর্ডের EIIN প্যানেলের মাধ্যমে সম্ভাব্য তালিকা যাচাই করে শিক্ষার্থীদের তথ্য চূড়ান্ত করবেন। সোনালী সেবার মাধ্যমে নির্ধারিত বোর্ড ফি (বিজ্ঞান ২,১৪০ টাকা, মানবিক ও ব্যবসায় শিক্ষা ২,০২০ টাকা) জমা দিতে হবে।',
        'বিলম্ব ফিসহ ফরম পূরণের শেষ তারিখ ৩১ ডিসেম্বর ২০২৬। কোনো অবস্থাতেই বোর্ড নির্ধারিত ফি-এর অতিরিক্ত অর্থ আদায় করা যাবে না।',
      ],
      en: [
        'Headmasters and Center Secretaries of all affiliated secondary schools are informed that SSC 2027 online Form Fill-up (e-FF) will commence on 10 December 2026.',
        'Institutions must verify probable candidate lists via the EIIN panel and settle board fees exclusively through Sonali Seba (Science: BDT 2,140; Humanities and Business Studies: BDT 2,020).',
        'The final date with late fee is 31 December 2026. Charging fees above the board schedule is strictly prohibited.',
      ],
    },
  },
  {
    id: 'NTC-2026-110',
    memoNo: 'ঢাশিবো/কলেজ/বৃত্তি/২০২৬/১১০',
    category: 'scholarship',
    urgent: true,
    date: '2026-11-20',
    fileSize: '340 KB',
    title: {
      bn: 'এইচএসসি ২০২৬ পরীক্ষায় উত্তীর্ণ মেধাবৃত্তি ও সাধারণ বৃত্তিপ্রাপ্ত শিক্ষার্থীদের ব্যাংক হিসাব হালনাগাদ প্রসঙ্গে',
      en: 'Bank Account Verification for HSC 2026 Merit and General Scholarship Recipients',
    },
    summary: {
      bn: 'বৃত্তিপ্রাপ্ত শিক্ষার্থীদের EFT-এর মাধ্যমে অর্থ প্রেরণের লক্ষ্যে ০৫ ডিসেম্বর ২০২৬-এর মধ্যে নিজ নিজ প্রতিষ্ঠানে ব্যাংক তথ্য দাখিলের নির্দেশ।',
      en: 'Scholarship recipients must submit active bank routing details through their institutions by 05 December 2026 for EFT disbursement.',
    },
    body: {
      bn: [
        '২০২৬ সালের এইচএসসি পরীক্ষার ফলাফলের ভিত্তিতে ঢাকা বোর্ডের আওতায় মেধাবৃত্তি ও সাধারণ বৃত্তিপ্রাপ্ত শিক্ষার্থীদের অবগতির জন্য জানানো যাচ্ছে যে, বৃত্তির অর্থ সরাসরি জি-টু-পি (G2P/EFT) পদ্ধতিতে প্রেরণ করা হবে।',
        'বৃত্তিপ্রাপ্ত শিক্ষার্থীকে অবশ্যই নিজ নামে খোলা সক্রিয় অনলাইন ব্যাংক হিসাব নম্বর, রাউটিং নম্বর এবং ভর্তি হওয়া উচ্চশিক্ষা প্রতিষ্ঠানের প্রত্যয়নপত্র অনলাইনে আপলোড করতে হবে।',
      ],
      en: [
        'Students awarded Merit or General Scholarships based on HSC 2026 results under BISE Dhaka will receive stipends directly via Government-to-Person (G2P) EFT transfer.',
        'Recipients must submit an active individual bank account number, branch routing number, and current university/college enrollment verification through their institution.',
      ],
    },
  },
  {
    id: 'NTC-2026-105',
    memoNo: 'ঢাশিবো/পনি/এইচএসসি/২০২৬/১০৫',
    category: 'hsc',
    urgent: false,
    date: '2026-11-15',
    fileSize: '188 KB',
    title: {
      bn: 'এইচএসসি ২০২৬ পরীক্ষার মূল সনদ ও নম্বরপত্র প্রতিষ্ঠান প্রধানদের নিকট বিতরণ সূচি',
      en: 'Distribution Schedule of HSC 2026 Original Certificates and Transcripts to Institutions',
    },
    summary: {
      bn: 'ঢাকা মহানগর ও ১৩টি জেলার কলেজসমূহের জন্য জেলাভিত্তিক নির্ধারিত তারিখে বকশীবাজার বোর্ড ভবন থেকে মূল সনদ সংগ্রহের সময়সূচি।',
      en: 'District-wise collection schedule from BISE Dhaka Bakshibazar office for college principals or authorized representatives.',
    },
    body: {
      bn: [
        'আগামী ২২ নভেম্বর থেকে ০৩ ডিসেম্বর ২০২৬ পর্যন্ত ঢাকা বোর্ডের অধীনস্থ ১৩টি জেলার কলেজসমূহের এইচএসসি ২০২৬ পরীক্ষার মূল সনদ ও নম্বরপত্র বিতরণ করা হবে।',
        'প্রতিষ্ঠান প্রধান অথবা তাঁর ক্ষমতাপ্রাপ্ত প্রতিনিধি (তিন কপি নমুনা স্বাক্ষর ও জাতীয় পরিচয়পত্রসহ) নির্ধারিত তারিখে ৩ নম্বর ভবনের ৫ম তলা থেকে সনদ সংগ্রহ করবেন।',
      ],
      en: [
        'Original certificates and transcripts for HSC 2026 will be distributed to institutions across all 13 districts from 22 November to 03 December 2026.',
        'College principals or authorized representatives carrying three specimen signatures and NID must collect packets from Building 3, 5th Floor on their assigned district date.',
      ],
    },
  },
  {
    id: 'NTC-2026-099',
    memoNo: 'ঢাশিবো/বিবিধ/সংশোধন/২০২৬/০৯৯',
    category: 'admin',
    urgent: false,
    date: '2026-11-10',
    fileSize: '164 KB',
    title: {
      bn: 'নাম ও জন্মতারিখ সংশোধন কমিটির নভেম্বর ২০২৬ সভার অনুমোদিত তালিকার আদেশ প্রকাশ',
      en: 'Publication of Approved Orders from November 2026 Name & Age Correction Committee Meeting',
    },
    summary: {
      bn: 'অনুমোদিত আবেদনকারীরা ট্র্যাকিং আইডি দিয়ে অনলাইন থেকে সংশোধনের আদেশ ডাউনলোড ও সোনালী সেবায় সংশোধিত সনদ ফি জমা দিতে পারবেন।',
      en: 'Approved applicants can check status via Tracking ID and pay revised certificate issuance fees via Sonali Seba.',
    },
    body: {
      bn: [
        'নাম ও বয়স সংশোধন কমিটির ০৮ নভেম্বর ২০২৬ তারিখের সভায় নিষ্পত্তিকৃত আবেদনসমূহের আদেশ পোর্টালে প্রকাশ করা হয়েছে।',
        'অনুমোদিত আবেদনকারীরা আবেদন ট্র্যাকিং পাতায় গিয়ে ট্র্যাকিং আইডি (যেমন: DHK-2026-3815) দিয়ে বর্তমান অবস্থা ও পরবর্তী সনদ উত্তোলনের নির্দেশনা দেখতে পারবেন।',
      ],
      en: [
        'Orders approved at the 08 November 2026 Name and Age Correction Committee sitting have been published.',
        'Applicants may enter their Tracking ID (e.g., DHK-2026-3815) in the Application Tracker to view approval notes and certificate collection steps.',
      ],
    },
  },
  {
    id: 'NTC-2026-092',
    memoNo: 'ঢাশিবো/প্রশা/দরপত্র/২০২৬/০৯২',
    category: 'tenders',
    urgent: false,
    date: '2026-11-04',
    fileSize: '412 KB',
    title: {
      bn: 'বোর্ডের পরীক্ষা শাখার ওএমআর (OMR) স্ক্যানার রক্ষণাবেক্ষণ ও টোনার সরবরাহের ই-জিপি দরপত্র বিজ্ঞপ্তি',
      en: 'e-GP Tender Notice for OMR Scanner Maintenance and Toner Supply for Examination Branch',
    },
    summary: {
      bn: 'আগ্রহী তালিকাভুক্ত সরবরাহকারী প্রতিষ্ঠানকে ই-জিপি পোর্টালের মাধ্যমে ২৫ নভেম্বর ২০২৬ দুপুর ২টার মধ্যে দরপত্র দাখিলের আহ্বান।',
      en: 'Enlisted vendors are invited to submit bids through the national e-GP portal by 25 November 2026, 2:00 PM.',
    },
    body: {
      bn: [
        'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকার পরীক্ষা নিয়ন্ত্রণ শাখার জন্য বার্ষিক ওএমআর (OMR) স্ক্যানার রক্ষণাবেক্ষণ ও আনুষঙ্গিক সামগ্রী ক্রয়ের নিমিত্ত ই-জিপি (e-GP) পদ্ধতিতে দরপত্র আহ্বান করা হচ্ছে।',
        'দরপত্র সংক্রান্ত বিস্তারিত স্পেসিফিকেশন ও শর্তাবলি বোর্ডের ক্রয় ও ভান্ডার শাখা থেকে জানা যাবে।',
      ],
      en: [
        'Bids are invited under e-GP procurement rules for annual maintenance of OMR scanners and consumables for the Examination Controller Branch.',
        'Detailed technical specifications and eligibility criteria are maintained by the Procurement & Store Section.',
      ],
    },
  },
  {
    id: 'NTC-2026-088',
    memoNo: 'ঢাশিবো/বিদ্যা/e-SIF/২০২৬/০৮৮',
    category: 'ssc',
    urgent: false,
    date: '2026-10-28',
    fileSize: '195 KB',
    title: {
      bn: 'নবম শ্রেণির (২০২৬-২৭ শিক্ষাবর্ষ) অনলাইন রেজিস্ট্রেশন (e-SIF) বিলম্ব ফিসহ সময় বর্ধিতকরণ',
      en: 'Extension of Class IX (2026-27 Session) Online Registration (e-SIF) with Late Fee',
    },
    summary: {
      bn: 'যেসব প্রতিষ্ঠান নির্ধারিত সময়ে নবম শ্রেণির শিক্ষার্থী নিবন্ধন সম্পন্ন করতে পারেনি তাদের জন্য চূড়ান্ত সুযোগ।',
      en: 'Final window for institutions that missed the initial Class IX e-SIF student registration deadline.',
    },
    body: {
      bn: [
        'শিক্ষার্থীদের বৃহত্তর স্বার্থে নবম শ্রেণির ২০২৬-২৭ শিক্ষাবর্ষের বাদ পড়া শিক্ষার্থীদের অনলাইন e-SIF নিবন্ধনের সময়সীমা আগামী ৩০ নভেম্বর ২০২৬ পর্যন্ত বর্ধিত করা হলো।',
        'বর্ধিত সময়ের পর আর কোনো নতুন শিক্ষার্থী অন্তর্ভুক্তির সুযোগ থাকবে না।',
      ],
      en: [
        'In the interest of students, the deadline for Class IX (2026-27) online e-SIF registration is extended up to 30 November 2026.',
        'No further registration requests will be accepted after this extended window closes.',
      ],
    },
  },
];
