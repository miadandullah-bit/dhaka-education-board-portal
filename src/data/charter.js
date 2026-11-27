/**
 * Citizen Charter (সেবা প্রদান প্রতিশ্রুতি) & Official Board Contact Data
 */

export const CITIZEN_CHARTER_ITEMS = [
  {
    id: 'CC-01',
    service: { bn: 'নাম, পিতা-মাতার নাম ও বয়স সংশোধন', en: 'Name, Parent Name & Age Correction' },
    recipient: { bn: 'শিক্ষার্থী / অভিভাবক (প্রতিষ্ঠান প্রধানের মাধ্যমে)', en: 'Student / Guardian (via Institution)' },
    fee: { bn: '৫৫৮ - ১,০৫৮ টাকা (সোনালী সেবা)', en: 'BDT 558 - 1,058 (Sonali Seba)' },
    sla: { bn: '২১ কর্মদিবস (কমিটি সভার পর)', en: '21 working days (post-committee)' },
    officer: { bn: 'উপ-সচিব (প্রমাণপত্র ও রেকর্ড)', en: 'Deputy Secretary (Records)' },
  },
  {
    id: 'CC-02',
    service: { bn: 'দ্বিনকল (ডুপ্লিকেট) নম্বরপত্র ও মূল সনদ (সাধারণ)', en: 'Duplicate Transcript & Certificate (Standard)' },
    recipient: { bn: 'উত্তীর্ণ শিক্ষার্থী', en: 'Passed Student' },
    fee: { bn: '৫০০ - ৭০০ টাকা', en: 'BDT 500 - 700' },
    sla: { bn: '১০ কর্মদিবস', en: '10 working days' },
    officer: { bn: 'উপ-পরীক্ষা নিয়ন্ত্রক (সনদ)', en: 'Deputy Controller (Certificates)' },
  },
  {
    id: 'CC-03',
    service: { bn: 'দ্বিনকল নম্বরপত্র ও সনদ (জরুরি)', en: 'Duplicate Transcript & Certificate (Urgent)' },
    recipient: { bn: 'উত্তীর্ণ শিক্ষার্থী', en: 'Passed Student' },
    fee: { bn: '১,০০০ - ১,২০০ টাকা', en: 'BDT 1,000 - 1,200' },
    sla: { bn: '৩ কর্মদিবস', en: '3 working days' },
    officer: { bn: 'উপ-পরীক্ষা নিয়ন্ত্রক (সনদ)', en: 'Deputy Controller (Certificates)' },
  },
  {
    id: 'CC-04',
    service: { bn: 'অনলাইন ছাড়পত্র (e-TC / BTC)', en: 'Electronic Transfer Certificate (e-TC)' },
    recipient: { bn: 'নবম-দ্বাদশ শ্রেণির শিক্ষার্থী', en: 'Class IX-XII Student' },
    fee: { bn: '৭০০ টাকা', en: 'BDT 700' },
    sla: { bn: '৭ কর্মদিবস (উভয় প্রতিষ্ঠান সম্মতির পর)', en: '7 working days (after dual approval)' },
    officer: { bn: 'বিদ্যালয় / কলেজ পরিদর্শক', en: 'Inspector of Schools / Colleges' },
  },
  {
    id: 'CC-05',
    service: { bn: 'বিদেশ গমন বা চাকরির জন্য সনদ সত্যায়ন ও যাচাই', en: 'Certificate Verification & Attestation' },
    recipient: { bn: 'শিক্ষার্থী / নিয়োগকারী সংস্থা', en: 'Student / Employer / Embassy' },
    fee: { bn: '৪০০ টাকা (প্রতি সনদ)', en: 'BDT 400 (per document)' },
    sla: { bn: '৫ কর্মদিবস', en: '5 working days' },
    officer: { bn: 'সহকারী পরীক্ষা নিয়ন্ত্রক (যাচাই)', en: 'Asst. Controller (Verification)' },
  },
  {
    id: 'CC-06',
    service: { bn: 'প্রতিষ্ঠানের ম্যানেজিং কমিটি / গভর্নিং বডি অনুমোদন', en: 'Managing Committee / Governing Body Approval' },
    recipient: { bn: 'শিক্ষাপ্রতিষ্ঠান (EIIN)', en: 'Educational Institution (EIIN)' },
    fee: { bn: '২,৫০০ - ৫,০০০ টাকা', en: 'BDT 2,500 - 5,000' },
    sla: { bn: '৩০ কর্মদিবস', en: '30 working days' },
    officer: { bn: 'সচিব / বিদ্যালয় পরিদর্শক', en: 'Secretary / Inspector of Schools' },
  },
];

export const BOARD_CONTACTS = {
  address: {
    bn: '১৩-১৪ জয়নাগ রোড, বকশীবাজার, ঢাকা-১২১১',
    en: '13-14 Joynag Road, Bakshibazar, Dhaka-1211',
  },
  helpline: '16222',
  officePhone: '+880-2-58610220',
  email: 'info@dhakaeducationboard.gov.bd',
  grievanceOfficer: {
    bn: 'অভিযোগ নিষ্পত্তি কর্মকর্তা (GRS): উপ-সচিব (প্রশাসন), কক্ষ ২০১, ১নং ভবন',
    en: 'Grievance Redress Officer (GRS): Deputy Secretary (Admin), Room 201, Building 1',
  },
  hours: {
    bn: 'রবিবার থেকে বৃহস্পতিবার, সকাল ৯:০০টা থেকে বিকাল ৪:০০টা (সরকারি ছুটির দিন ব্যতীত)',
    en: 'Sunday to Thursday, 9:00 AM to 4:00 PM (excluding public holidays)',
  },
  districts: {
    bn: 'ঢাকা, গাজীপুর, নারায়ণগঞ্জ, মুন্সিগঞ্জ, মানিকগঞ্জ, নরসিংদী, টাঙ্গাইল, কিশোরগঞ্জ, ফরিদপুর, গোপালগঞ্জ, মাদারীপুর, রাজবাড়ী ও শরীয়তপুর (১৩টি জেলা)',
    en: 'Dhaka, Gazipur, Narayanganj, Munshiganj, Manikganj, Narsingdi, Tangail, Kishoreganj, Faridpur, Gopalganj, Madaripur, Rajbari, and Shariatpur (13 districts)',
  },
};
