export const LAB_INFO = {
  name: 'Hindustan Laboratory',
  shortName: 'Hindustan Lab',
  established: 2002,
  yearsExperience: '24+',
  landmark: 'Near Govt. Sr. Sec. School',
  addressLine1: 'Ward No. 8, Near Govt. Sr. Sec. School',
  addressLine2: 'Thalarka, Tehsil Rawatsar',
  addressLine3: 'District Hanumangarh, Rajasthan – 335524, India',
  fullAddress:
    'Ward No. 8, Near Govt. Sr. Sec. School, Thalarka, Tehsil Rawatsar, District Hanumangarh, Rajasthan – 335524, India',
  phoneDisplay: '+91 77330 03846',
  phoneHref: 'tel:+917733003846',
  whatsappNumber: '917733003846',
  whatsappHref: 'https://wa.me/917733003846',
  email: 'hindustanlabtlk@gmail.com',
  emailHref: 'mailto:hindustanlabtlk@gmail.com',
  instagramHandle: '@hindustanlabtlk',
  instagramUrl: 'https://instagram.com/hindustanlabtlk',
  hoursShort: '7:00 AM – 8:00 PM',
  hoursDetail: 'Open Daily · Monday to Sunday, 7:00 AM – 8:00 PM',
  qualifications: 'DMLT / CMLT Certified',
  university: 'JRN Rajasthan Vidyapeeth University',
  accessibility: 'Wheelchair-accessible facility',
  ratingLabel: '5.0 / 5.0',
  ratingSource: 'Local JustDial Listing',
  serviceArea: 'Thalarka, Rawatsar, Nohar & nearby villages',
  partnerCities: ['Delhi', 'Jaipur', 'Hanumangarh'],
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Thalarka,+Hanumangarh,+Rajasthan+335524&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hindustan+Laboratory+Ward+No+8+Thalarka+Hanumangarh+Rajasthan+335524',
  developerName: 'Ajay Saini',
  developerHandle: '@ajexweb',
  developerUrl: 'https://instagram.com/ajexweb',
} as const;

export type TestCategory =
  | 'Blood & CBC'
  | 'Fever Profiles'
  | 'LFT & KFT'
  | 'Urine & Routine'
  | 'Outsourced Specialized';

export const TEST_CATEGORIES: readonly TestCategory[] = [
  'Blood & CBC',
  'Fever Profiles',
  'LFT & KFT',
  'Urine & Routine',
  'Outsourced Specialized',
] as const;

export interface DiagnosticTest {
  id: string;
  code: string;
  name: string;
  category: TestCategory;
  summary: string;
  sampleType: string;
  preparation: string;
  reportTime: string;
  isOutsourced?: boolean;
}

export const DIAGNOSTIC_TESTS: DiagnosticTest[] = [
  // Blood & CBC
  {
    id: 'cbc',
    code: 'HL-101',
    name: 'Complete Blood Count (CBC)',
    category: 'Blood & CBC',
    summary:
      'Automated cell counter analysis covering hemoglobin, RBC, WBC differential, and platelet count.',
    sampleType: 'EDTA Whole Blood',
    preparation: 'No fasting required',
    reportTime: 'Same day (1–2 hrs)',
  },
  {
    id: 'hemoglobin',
    code: 'HL-102',
    name: 'Hemoglobin (Hb) Estimation',
    category: 'Blood & CBC',
    summary:
      'Measures oxygen-carrying red blood cell protein to screen for anemia and general blood strength.',
    sampleType: 'EDTA Whole Blood',
    preparation: 'No fasting required',
    reportTime: 'Same day (30–45 min)',
  },
  {
    id: 'esr',
    code: 'HL-103',
    name: 'Erythrocyte Sedimentation Rate (ESR)',
    category: 'Blood & CBC',
    summary:
      'Assesses general inflammation indicators related to infections or joint discomfort.',
    sampleType: 'EDTA Whole Blood',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },
  {
    id: 'blood-sugar-fasting',
    code: 'HL-104',
    name: 'Blood Sugar — Fasting (FBS)',
    category: 'Blood & CBC',
    summary:
      'Baseline glucose screening for diabetes detection and routine sugar monitoring.',
    sampleType: 'Fluoride Plasma',
    preparation: '8–10 hrs overnight fasting',
    reportTime: 'Same day (1 hr)',
  },
  {
    id: 'blood-sugar-pp',
    code: 'HL-105',
    name: 'Blood Sugar — Post Prandial (PPBS)',
    category: 'Blood & CBC',
    summary:
      'Measures blood glucose level two hours after starting a regular meal.',
    sampleType: 'Fluoride Plasma',
    preparation: '2 hrs after meal',
    reportTime: 'Same day (1 hr)',
  },
  {
    id: 'blood-group',
    code: 'HL-106',
    name: 'Blood Group & Rh Typing',
    category: 'Blood & CBC',
    summary:
      'Determines ABO blood group (A, B, AB, O) and Rh positive or negative factor.',
    sampleType: 'Whole Blood',
    preparation: 'No fasting required',
    reportTime: 'Same day (30 min)',
  },
  {
    id: 'lipid-profile',
    code: 'HL-107',
    name: 'Lipid Profile (Cholesterol Panel)',
    category: 'Blood & CBC',
    summary:
      'Checks Total Cholesterol, HDL, LDL, VLDL, and Triglycerides for heart health tracking.',
    sampleType: 'Serum',
    preparation: '10–12 hrs fasting preferred',
    reportTime: 'Same day (3–4 hrs)',
  },

  // Fever Profiles
  {
    id: 'fever-panel-basic',
    code: 'HL-201',
    name: 'Basic Fever Profile',
    category: 'Fever Profiles',
    summary:
      'Combines CBC, Malaria antigen/smear check, Widal test, and urine routine for acute fever evaluation.',
    sampleType: 'Blood & Urine',
    preparation: 'No fasting required',
    reportTime: 'Same day (2–3 hrs)',
  },
  {
    id: 'dengue-ns1-igm',
    code: 'HL-202',
    name: 'Dengue NS1 Antigen & IgM/IgG',
    category: 'Fever Profiles',
    summary:
      'Rapid screening for early dengue infection and antibodies paired with platelet guidance.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },
  {
    id: 'malaria-card-smear',
    code: 'HL-203',
    name: 'Malaria Parasite (Card & Slide)',
    category: 'Fever Profiles',
    summary:
      'Dual antigen detection and microscopy smear examination for Plasmodium vivax and falciparum.',
    sampleType: 'EDTA Whole Blood',
    preparation: 'No fasting required',
    reportTime: 'Same day (1–2 hrs)',
  },
  {
    id: 'widal-typhoid',
    code: 'HL-204',
    name: 'Widal Test (Typhoid Screen)',
    category: 'Fever Profiles',
    summary:
      'Detects antibodies associated with Salmonella typhi and paratyphi during prolonged fever.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (1–2 hrs)',
  },
  {
    id: 'crp',
    code: 'HL-205',
    name: 'C-Reactive Protein (CRP)',
    category: 'Fever Profiles',
    summary:
      'Sensitive blood marker that indicates the degree of acute infection or inflammation.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },

  // LFT & KFT
  {
    id: 'lft',
    code: 'HL-301',
    name: 'Liver Function Test (LFT)',
    category: 'LFT & KFT',
    summary:
      'Evaluates Bilirubin (Total/Direct), SGOT, SGPT, Alkaline Phosphatase, and Serum Proteins.',
    sampleType: 'Serum',
    preparation: 'No strict fasting (morning preferred)',
    reportTime: 'Same day (3–4 hrs)',
  },
  {
    id: 'kft',
    code: 'HL-302',
    name: 'Kidney Function Test (KFT / RFT)',
    category: 'LFT & KFT',
    summary:
      'Measures Blood Urea, Serum Creatinine, Uric Acid, Sodium, and Potassium levels.',
    sampleType: 'Serum',
    preparation: 'No strict fasting required',
    reportTime: 'Same day (3–4 hrs)',
  },
  {
    id: 'serum-creatinine',
    code: 'HL-303',
    name: 'Serum Creatinine & Urea',
    category: 'LFT & KFT',
    summary:
      'Focused renal filtration check frequently advised during medication or routine checkups.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },
  {
    id: 'bilirubin',
    code: 'HL-304',
    name: 'Serum Bilirubin (Total & Direct)',
    category: 'LFT & KFT',
    summary:
      'Targeted jaundice and liver bile metabolism screening for adults and children.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },
  {
    id: 'uric-acid',
    code: 'HL-305',
    name: 'Serum Uric Acid',
    category: 'LFT & KFT',
    summary:
      'Assesses uric acid buildup often linked to gout, joint pain, or kidney stone risk.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },

  // Urine & Routine
  {
    id: 'urine-rm',
    code: 'HL-401',
    name: 'Urine Routine & Microscopy (R/M)',
    category: 'Urine & Routine',
    summary:
      'Physical, chemical, and microscopic examination for urinary infection, sugar, protein, or crystals.',
    sampleType: 'Mid-stream Urine',
    preparation: 'Sterile container (morning best)',
    reportTime: 'Same day (1–2 hrs)',
  },
  {
    id: 'stool-rm',
    code: 'HL-402',
    name: 'Stool Routine & Microscopy',
    category: 'Urine & Routine',
    summary:
      'Microscopic screening for digestive infections, parasites, and occult blood indicators.',
    sampleType: 'Fresh Stool Sample',
    preparation: 'Clean sterile container',
    reportTime: 'Same day (2–3 hrs)',
  },
  {
    id: 'ra-factor',
    code: 'HL-403',
    name: 'RA Factor (Rheumatoid Arthritis)',
    category: 'Urine & Routine',
    summary:
      'Blood screening for persistent joint stiffness and autoimmune arthritis evaluation.',
    sampleType: 'Serum',
    preparation: 'No fasting required',
    reportTime: 'Same day (2 hrs)',
  },
  {
    id: 'pregnancy-upt',
    code: 'HL-404',
    name: 'Urine Pregnancy Test (UPT)',
    category: 'Urine & Routine',
    summary:
      'Confidential rapid beta-hCG test with reliable early screening accuracy.',
    sampleType: 'First Morning Urine',
    preparation: 'First morning sample preferred',
    reportTime: 'Same day (30 min)',
  },

  // Outsourced Specialized
  {
    id: 'thyroid-profile',
    code: 'HL-501',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Outsourced Specialized',
    summary:
      'Comprehensive hormone assessment processed via our partner reference labs in Delhi, Jaipur, or Hanumangarh.',
    sampleType: 'Serum',
    preparation: 'Morning sample preferred',
    reportTime: '24–36 hrs',
    isOutsourced: true,
  },
  {
    id: 'hba1c',
    code: 'HL-502',
    name: 'HbA1c (3-Month Sugar Average)',
    category: 'Outsourced Specialized',
    summary:
      'Tracks average blood glucose control over the past 2–3 months for diabetes management.',
    sampleType: 'EDTA Whole Blood',
    preparation: 'No fasting required',
    reportTime: '24–36 hrs',
    isOutsourced: true,
  },
  {
    id: 'vitamin-b12-d3',
    code: 'HL-503',
    name: 'Vitamin D (25-OH) & Vitamin B12',
    category: 'Outsourced Specialized',
    summary:
      'Specialized nutritional panel assessing bone health, fatigue, and nerve support levels.',
    sampleType: 'Serum',
    preparation: 'No strict fasting required',
    reportTime: '24–48 hrs',
    isOutsourced: true,
  },
  {
    id: 'urine-culture',
    code: 'HL-504',
    name: 'Urine Culture & Sensitivity',
    category: 'Outsourced Specialized',
    summary:
      'Identifies specific bacteria and effective antibiotic options through accredited partner microbiology labs.',
    sampleType: 'Sterile Mid-stream Urine',
    preparation: 'Before starting antibiotics',
    reportTime: '48–72 hrs',
    isOutsourced: true,
  },
  {
    id: 'iron-studies',
    code: 'HL-505',
    name: 'Iron Studies & Ferritin Panel',
    category: 'Outsourced Specialized',
    summary:
      'Detailed iron storage and binding analysis for unexplained weakness or persistent anemia.',
    sampleType: 'Serum',
    preparation: '8–10 hrs fasting preferred',
    reportTime: '24–48 hrs',
    isOutsourced: true,
  },
  {
    id: 'psa-cancer-marker',
    code: 'HL-506',
    name: 'Specialized Markers & Biopsy Dispatch',
    category: 'Outsourced Specialized',
    summary:
      'Sample collection and cold-chain dispatch to leading NABL-accredited reference labs in Delhi, Jaipur, and Hanumangarh.',
    sampleType: 'Per doctor prescription',
    preparation: 'Confirm with lab before visit',
    reportTime: '2–5 days',
    isOutsourced: true,
  },
];

export const TIME_SLOTS = [
  '7:00 AM – 9:00 AM (Morning Fasting)',
  '9:00 AM – 11:30 AM',
  '11:30 AM – 2:00 PM',
  '2:00 PM – 5:00 PM',
  '5:00 PM – 8:00 PM',
] as const;

export const QUALITY_PILLARS = [
  {
    index: '01',
    title: 'DMLT / CMLT Qualified Oversight',
    description:
      'Every routine test is handled and reviewed under certified qualifications from JRN Rajasthan Vidyapeeth University.',
  },
  {
    index: '02',
    title: 'Single-Use Sterile Collection',
    description:
      'Sealed disposable needles, vacutainer tubes, and sanitized collection surfaces maintain clean patient safety on every visit.',
  },
  {
    index: '03',
    title: 'Automated Hematology Accuracy',
    description:
      'Calibrated automated cell analysis paired with manual microscopy cross-checks for dependable CBC and fever reporting.',
  },
  {
    index: '04',
    title: 'Reference Lab Cold-Chain Network',
    description:
      'Specialized hormone, vitamin, and culture samples are carefully dispatched to top reference labs in Delhi, Jaipur, and Hanumangarh.',
  },
] as const;

export function buildWhatsAppBookingUrl(params: {
  patientName: string;
  phone: string;
  testName: string;
  date: string;
  timeSlot: string;
  visitType: 'Lab Visit' | 'Home Collection';
  notes?: string;
}): string {
  const lines = [
    'Hello Hindustan Laboratory, I would like to book a diagnostic test:',
    '',
    `Patient Name: ${params.patientName}`,
    `Phone: ${params.phone}`,
    `Test Requested: ${params.testName}`,
    `Visit Type: ${params.visitType}`,
    `Preferred Date: ${params.date}`,
    `Preferred Time: ${params.timeSlot}`,
  ];

  if (params.notes && params.notes.trim().length > 0) {
    lines.push(`Additional Notes: ${params.notes.trim()}`);
  }

  lines.push('', 'Sent via Hindustan Laboratory Website');

  return `https://wa.me/${LAB_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
