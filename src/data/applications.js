/**
 * Application Status Records (Seeded Sample Tracking IDs + User-Submitted Records)
 */
import { state } from '../state.js';

export const SEEDED_APPLICATIONS = [
  {
    trackingId: 'DHK-2026-4092',
    isDemo: true,
    serviceType: {
      bn: 'নাম ও জন্মতারিখ সংশোধন (SSC ২০২৩)',
      en: 'Name & Date of Birth Correction (SSC 2023)',
    },
    applicantName: 'তানভীর আহমেদ (Tanvir Ahmed)',
    exam: 'SSC',
    year: '2023',
    roll: '142890',
    institution: 'ঢাকা কলেজিয়েট স্কুল (EIIN: 108112)',
    submittedDate: '2026-11-12',
    slaTargetDate: '2026-12-10',
    feePaid: 1058,
    challanNo: 'SSB-261112-88412',
    paymentStatus: 'paid',
    overallStatus: 'in_review',
    statusLabel: {
      bn: 'বোর্ড সংশোধন কমিটির পর্যালোচনায়',
      en: 'Under Board Correction Committee Review',
    },
    stages: [
      {
        title: { bn: 'অনলাইন আবেদন দাখিল', en: 'Online Application Submitted' },
        date: '2026-11-12 10:42',
        state: 'completed',
        note: {
          bn: 'শিক্ষার্থী কর্তৃক প্রয়োজনীয় কাগজপত্রসহ আবেদন দাখিল সম্পন্ন।',
          en: 'Application and supporting document checklist submitted by applicant.',
        },
      },
      {
        title: { bn: 'শিক্ষাপ্রতিষ্ঠান প্রধান কর্তৃক যাচাই ও প্রেরণ', en: 'Verified & Forwarded by Institution Head' },
        date: '2026-11-14 15:18',
        state: 'completed',
        note: {
          bn: 'EIIN 108112 থেকে ভর্তি রেজিস্টার অনুযায়ী তথ্য সত্যায়িত।',
          en: 'Records verified against admission register by EIIN 108112.',
        },
      },
      {
        title: { bn: 'সোনালী সেবা ফি যাচাই সম্পন্ন', en: 'Sonali Seba Fee Confirmed' },
        date: '2026-11-15 09:05',
        state: 'completed',
        note: {
          bn: 'চালান নং SSB-261112-88412 বাবদ ১,০৫৮ টাকা গৃহীত হয়েছে।',
          en: 'Payment of BDT 1,058 confirmed under Challan SSB-261112-88412.',
        },
      },
      {
        title: { bn: 'নাম ও বয়স সংশোধন কমিটির সভায় উপস্থাপন', en: 'Board Correction Committee Review' },
        date: '2026-11-24 11:30',
        state: 'current',
        note: {
          bn: 'নথি নং ৪৪/নভেম্বর অনুযায়ী উপ-সচিব (রেকর্ড) শাখায় চূড়ান্ত যাচাই চলছে।',
          en: 'Queued at Deputy Secretary (Records) desk for committee docket #44/Nov.',
        },
      },
      {
        title: { bn: 'আদেশ প্রকাশ ও সংশোধিত সনদ ইস্যু', en: 'Order Published & Revised Document Ready' },
        date: 'Pending',
        state: 'pending',
        note: {
          bn: 'অনুমোদনের পর এই পাতা থেকেই সংশোধিত আদেশ ডাউনলোড করা যাবে।',
          en: 'Official correction order will appear here once approved.',
        },
      },
    ],
  },
  {
    trackingId: 'DHK-2026-3815',
    isDemo: true,
    serviceType: {
      bn: 'দ্বিনকল একাডেমিক ট্রান্সক্রিপ্ট উত্তোলন (HSC ২০২৪)',
      en: 'Duplicate Academic Transcript Request (HSC 2024)',
    },
    applicantName: 'নুসরাত জাহান মিম (Nusrat Jahan Mim)',
    exam: 'HSC',
    year: '2024',
    roll: '309412',
    institution: 'ভিকারুননিসা নূন স্কুল অ্যান্ড কলেজ (EIIN: 108155)',
    submittedDate: '2026-11-05',
    slaTargetDate: '2026-11-18',
    feePaid: 530,
    challanNo: 'SSB-261105-71029',
    paymentStatus: 'paid',
    overallStatus: 'approved',
    statusLabel: {
      bn: 'অনুমোদিত ও সংগ্রহের জন্য প্রস্তুত',
      en: 'Approved & Ready for Collection',
    },
    stages: [
      {
        title: { bn: 'অনলাইন আবেদন দাখিল', en: 'Online Application Submitted' },
        date: '2026-11-05 12:10',
        state: 'completed',
        note: { bn: 'জিডি ও পত্রিকার বিজ্ঞপ্তি কপিসহ দাখিল।', en: 'Submitted with Police GD and newspaper clipping.' },
      },
      {
        title: { bn: 'সোনালী সেবা ফি যাচাই সম্পন্ন', en: 'Sonali Seba Fee Confirmed' },
        date: '2026-11-05 14:22',
        state: 'completed',
        note: { bn: 'চালান নং SSB-261105-71029 বাবদ ৫৩০ টাকা গৃহীত।', en: 'BDT 530 confirmed via Challan SSB-261105-71029.' },
      },
      {
        title: { bn: 'পরীক্ষা নিয়ন্ত্রক (সনদ) শাখায় যাচাই', en: 'Certificate Section Verification' },
        date: '2026-11-10 16:00',
        state: 'completed',
        note: { bn: 'মূল টেবুলেশন শিটের সাথে নম্বরপত্র যাচাই সম্পন্ন।', en: 'Verified against original tabulation sheet.' },
      },
      {
        title: { bn: 'দ্বিনকল ট্রান্সক্রিপ্ট মুদ্রণ ও স্বাক্ষর', en: 'Transcript Printed & Signed' },
        date: '2026-11-14 11:15',
        state: 'completed',
        note: {
          bn: 'বকশীবাজার ৩নং ভবনের নিচতলার ওয়ান স্টপ কাউন্টার (কক্ষ ১০৪) থেকে সংগ্রহযোগ্য।',
          en: 'Ready for pickup at One-Stop Counter (Room 104, Building 3, Bakshibazar) with NID.',
        },
      },
    ],
  },
  {
    trackingId: 'DHK-2026-4108',
    isDemo: true,
    serviceType: {
      bn: 'অনলাইন ছাড়পত্র e-TC (একাদশ শ্রেণি)',
      en: 'Electronic Transfer Certificate e-TC (Class XI)',
    },
    applicantName: 'রাফিউল ইসলাম (Rafiul Islam)',
    exam: 'HSC',
    year: '2026',
    roll: '518204',
    institution: 'নটর ডেম কলেজ / ঢাকা সিটি কলেজ',
    submittedDate: '2026-11-22',
    slaTargetDate: '2026-12-01',
    feePaid: 0,
    challanNo: 'SSB-PENDING-4108',
    paymentStatus: 'action_required',
    overallStatus: 'action_required',
    statusLabel: {
      bn: 'সোনালী সেবা পেমেন্ট বকেয়া (করণীয় রয়েছে)',
      en: 'Sonali Seba Payment Pending (Action Required)',
    },
    stages: [
      {
        title: { bn: 'ই-টিসি আবেদন দাখিল', en: 'e-TC Request Submitted' },
        date: '2026-11-22 09:50',
        state: 'completed',
        note: { bn: 'আবেদনটি সিস্টেমে নিবন্ধিত হয়েছে।', en: 'Request logged in e-TC workflow.' },
      },
      {
        title: { bn: 'উভয় শিক্ষাপ্রতিষ্ঠানের অনলাইন সম্মতি', en: 'Dual Institution Endorsement' },
        date: '2026-11-23 16:40',
        state: 'completed',
        note: { bn: 'বর্তমান ও গন্তব্য উভয় প্রতিষ্ঠান ছাড়পত্র অনুমোদন করেছে।', en: 'Both current and target colleges approved seat transfer.' },
      },
      {
        title: { bn: 'সোনালী সেবা ফি (৭০০ টাকা) পরিশোধ', en: 'Sonali Seba Fee Payment (BDT 700)' },
        date: 'Action Required',
        state: 'action',
        note: {
          bn: 'কলেজ পরিদর্শক অনুমোদনের জন্য আগামী ৩ কর্মদিবসের মধ্যে ৭০০ টাকা সোনালী সেবায় পরিশোধ করুন।',
          en: 'Please pay BDT 700 via Sonali Seba within 3 working days to route to Inspector of Colleges.',
        },
      },
      {
        title: { bn: 'বোর্ড চূড়ান্ত ছাড়পত্র আদেশ প্রকাশ', en: 'Board Final TC Order Issued' },
        date: 'Pending',
        state: 'pending',
        note: { bn: 'ফি নিশ্চিত হওয়ার ২ কর্মদিবসের মধ্যে আদেশ পাওয়া যাবে।', en: 'Issued within 2 working days after fee confirmation.' },
      },
    ],
  },
];

export function findApplicationById(trackingId) {
  const normalized = String(trackingId || '').trim().toUpperCase();
  if (!normalized) return null;
  const all = [...state.submittedApplications, ...SEEDED_APPLICATIONS];
  return all.find((item) => item.trackingId.toUpperCase() === normalized) || null;
}

export function getAllTrackingIds() {
  const all = [...state.submittedApplications, ...SEEDED_APPLICATIONS];
  return all.map((a) => ({
    trackingId: a.trackingId,
    label: a.serviceType,
    isUserCreated: !a.isDemo,
  }));
}
