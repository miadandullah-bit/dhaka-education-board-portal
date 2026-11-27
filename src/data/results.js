/**
 * Sample Exam Result Records & Official Grading Scale
 * Labeled explicitly as demonstration records (নমুনা তথ্য).
 */

export const SAMPLE_RESULTS = [
  {
    exam: 'SSC',
    year: '2026',
    roll: '142890',
    regNo: '2110548291',
    name: 'তানভীর আহমেদ (TANVIR AHMED)',
    fatherName: 'মো. রফিকুল ইসলাম (MD. RAFIQUL ISLAM)',
    motherName: 'সালমা আক্তার (SALMA AKTER)',
    dob: '2010-03-14',
    group: { bn: 'বিজ্ঞান', en: 'Science' },
    studentType: { bn: 'নিয়মিত', en: 'Regular' },
    institution: { bn: 'ঢাকা কলেজিয়েট স্কুল (EIIN: 108112)', en: 'Dhaka Collegiate School (EIIN: 108112)' },
    resultStatus: { bn: 'উত্তীর্ণ (Passed)', en: 'Passed' },
    gpa: '5.00',
    subjects: [
      { code: '101', name: { bn: 'বাংলা', en: 'Bangla' }, grade: 'A+', point: '5.00' },
      { code: '107', name: { bn: 'ইংরেজি', en: 'English' }, grade: 'A+', point: '5.00' },
      { code: '109', name: { bn: 'গণিত', en: 'Mathematics' }, grade: 'A+', point: '5.00' },
      { code: '150', name: { bn: 'বাংলাদেশ ও বিশ্বপরিচয়', en: 'Bangladesh & Global Studies' }, grade: 'A+', point: '5.00' },
      { code: '111', name: { bn: 'ধর্ম ও নৈতিক শিক্ষা', en: 'Religion & Moral Education' }, grade: 'A+', point: '5.00' },
      { code: '136', name: { bn: 'পদার্থবিজ্ঞান', en: 'Physics' }, grade: 'A+', point: '5.00' },
      { code: '137', name: { bn: 'রসায়ন', en: 'Chemistry' }, grade: 'A+', point: '5.00' },
      { code: '138', name: { bn: 'জীববিজ্ঞান', en: 'Biology' }, grade: 'A+', point: '5.00' },
      { code: '154', name: { bn: 'তথ্য ও যোগাযোগ প্রযুক্তি', en: 'Information & Comm. Tech' }, grade: 'A+', point: '5.00' },
      { code: '126', name: { bn: 'উচ্চতর গণিত (৪র্থ বিষয়)', en: 'Higher Mathematics (4th Subject)' }, grade: 'A+', point: '5.00' },
    ],
  },
  {
    exam: 'HSC',
    year: '2026',
    roll: '309412',
    regNo: '1910884320',
    name: 'নুসরাত জাহান মিম (NUSRAT JAHAN MIM)',
    fatherName: 'মো. আনোয়ার হোসেন (MD. ANOWAR HOSSAIN)',
    motherName: 'রেহানা পারভীন (REHANA PARVIN)',
    dob: '2008-08-22',
    group: { bn: 'বিজ্ঞান', en: 'Science' },
    studentType: { bn: 'নিয়মিত', en: 'Regular' },
    institution: { bn: 'ভিকারুননিসা নূন স্কুল অ্যান্ড কলেজ (EIIN: 108155)', en: 'Viqarunnisa Noon School & College (EIIN: 108155)' },
    resultStatus: { bn: 'উত্তীর্ণ (Passed)', en: 'Passed' },
    gpa: '4.92',
    subjects: [
      { code: '101', name: { bn: 'বাংলা', en: 'Bangla' }, grade: 'A+', point: '5.00' },
      { code: '107', name: { bn: 'ইংরেজি', en: 'English' }, grade: 'A', point: '4.00' },
      { code: '275', name: { bn: 'তথ্য ও যোগাযোগ প্রযুক্তি', en: 'Information & Comm. Tech' }, grade: 'A+', point: '5.00' },
      { code: '174', name: { bn: 'পদার্থবিজ্ঞান', en: 'Physics' }, grade: 'A+', point: '5.00' },
      { code: '176', name: { bn: 'রসায়ন', en: 'Chemistry' }, grade: 'A+', point: '5.00' },
      { code: '178', name: { bn: 'জীববিজ্ঞান', en: 'Biology' }, grade: 'A+', point: '5.00' },
      { code: '265', name: { bn: 'উচ্চতর গণিত (৪র্থ বিষয়)', en: 'Higher Mathematics (4th Subject)' }, grade: 'A+', point: '5.00' },
    ],
  },
  {
    exam: 'SSC',
    year: '2025',
    roll: '215604',
    regNo: '2010339184',
    name: 'সাব্বির মাহমুদ (SABBIR MAHMUD)',
    fatherName: 'আবুল কালাম (ABUL KALAM)',
    motherName: 'ফাতেমা বেগম (FATEMA BEGUM)',
    dob: '2009-11-09',
    group: { bn: 'ব্যবসায় শিক্ষা', en: 'Business Studies' },
    studentType: { bn: 'নিয়মিত', en: 'Regular' },
    institution: { bn: 'মতিঝিল সরকারি বালক উচ্চ বিদ্যালয় (EIIN: 108245)', en: 'Motijheel Govt. Boys High School (EIIN: 108245)' },
    resultStatus: { bn: 'উত্তীর্ণ (Passed)', en: 'Passed' },
    gpa: '4.56',
    subjects: [
      { code: '101', name: { bn: 'বাংলা', en: 'Bangla' }, grade: 'A', point: '4.00' },
      { code: '107', name: { bn: 'ইংরেজি', en: 'English' }, grade: 'A', point: '4.00' },
      { code: '109', name: { bn: 'গণিত', en: 'Mathematics' }, grade: 'A+', point: '5.00' },
      { code: '146', name: { bn: 'হিসাববিজ্ঞান', en: 'Accounting' }, grade: 'A+', point: '5.00' },
      { code: '152', name: { bn: 'ফিন্যান্স ও ব্যাংকিং', en: 'Finance & Banking' }, grade: 'A', point: '4.00' },
      { code: '143', name: { bn: 'ব্যবসায় উদ্যোগ', en: 'Business Entrepreneurship' }, grade: 'A+', point: '5.00' },
      { code: '127', name: { bn: 'সাধারণ বিজ্ঞান', en: 'General Science' }, grade: 'A', point: '4.00' },
      { code: '154', name: { bn: 'তথ্য ও যোগাযোগ প্রযুক্তি', en: 'Information & Comm. Tech' }, grade: 'A+', point: '5.00' },
      { code: '141', name: { bn: 'কৃষিশিক্ষা (৪র্থ বিষয়)', en: 'Agriculture Studies (4th Subject)' }, grade: 'A+', point: '5.00' },
    ],
  },
];

export const GRADING_SCALE = [
  { range: '80 - 100', letter: 'A+', point: '5.00' },
  { range: '70 - 79', letter: 'A', point: '4.00' },
  { range: '60 - 69', letter: 'A-', point: '3.50' },
  { range: '50 - 59', letter: 'B', point: '3.00' },
  { range: '40 - 49', letter: 'C', point: '2.00' },
  { range: '33 - 39', letter: 'D', point: '1.00' },
  { range: '00 - 32', letter: 'F', point: '0.00' },
];

export function lookupResult({ exam, year, roll, regNo }) {
  return (
    SAMPLE_RESULTS.find(
      (r) =>
        r.exam === exam &&
        r.year === year &&
        r.roll === String(roll).trim() &&
        r.regNo === String(regNo).trim()
    ) || null
  );
}
