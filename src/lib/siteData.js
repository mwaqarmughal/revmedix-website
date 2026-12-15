export const SITE = {
  name: 'RevMedix Solutions LLC',
  shortName: 'RevMedix',
  tagline: 'MAXIMIZE YOUR REVENUE. MINIMIZE YOUR STRESS.',
  email: 'info@revmedixsolutions.com',
  phone: '7868696569',
  phoneDisplay: '(786) 869-6569',
  phoneHref: 'tel:+17868696569',
  linkedIn: 'https://www.linkedin.com/company/revmedix-solutions-llc/',
  serviceArea: 'Serving behavioral health providers nationwide',
  hours: 'Monday–Friday, 8:00am–6:00pm ET',
};

export const IMAGES = {
  logo: '/logo.jpg',
  logoBanner:
    'https://horizons-cdn.hostinger.com/2f4d2dab-c851-4af4-afd3-a2f716c109a9/5db2ffabdc6ee3b7789dd8ef2a975933.jpg',
  hero: 'https://horizons-cdn.hostinger.com/2f4d2dab-c851-4af4-afd3-a2f716c109a9/5db2ffabdc6ee3b7789dd8ef2a975933.jpg',
  team: 'https://images.hostinger.com/8447fa7d-fbad-4239-8640-e01e7e6e9ebf.png',
  session: 'https://images.hostinger.com/60fb628f-1a98-4330-8f55-a497d0f81afc.png',
  docs: 'https://images.hostinger.com/49e987c0-8f07-47db-a0fb-def613d832cc.png',
  hipaa: 'https://images.hostinger.com/f4532d1f-6b51-4a38-a9ff-a1dd09199dce.png',
  clinic: 'https://images.hostinger.com/c618809d-a627-41d0-ad48-0e6280eb56e3.png',
};

export const PAYERS = [
  'Aetna',
  'Cigna',
  'UnitedHealthcare',
  'Blue Cross Blue Shield',
  'Optum',
  'Anthem',
  'Humana',
  'Magellan Health',
  'Beacon Health Options',
  'Medicare',
  'Medicaid',
  'TRICARE',
  'Kaiser Permanente',
  'Ambetter',
  'Molina Healthcare',
  'Centene',
];

export const SERVICES = [
  {
    slug: 'eligibility-benefits',
    title: 'Eligibility & Benefits Verification',
    shortTitle: 'Eligibility & Benefits',
    summary:
      'Insurance verification completed before intake so coverage, patient responsibility, and behavioral health benefits are clear before care begins.',
    description:
      'Every new patient and re-admission is verified before services begin. Copays, deductibles, authorization requirements, level-of-care criteria, session limits, and covered behavioral health services are reviewed so issues surface before they become denials.',
    image: IMAGES.docs,
    includes: [
      'Real-time eligibility checks across commercial, Medicare, Medicaid, and BH carve-out plans',
      'Benefit summaries tailored to therapy, psychiatry, testing, IOP/PHP, and SUD services',
      'Authorization requirement flags before the first billable encounter',
      'Session and unit limit tracking throughout the episode of care',
      'Patient responsibility estimates your front desk can share with confidence',
    ],
    painPoints: [
      'Surprise denials after the first session because benefits were never confirmed',
      'Staff spending hours on hold with payers instead of supporting patients',
      'Unclear telehealth, parity, and out-of-network rules delaying intake',
    ],
  },
  {
    slug: 'utilization-review',
    title: 'Prior Authorizations & Utilization Review',
    shortTitle: 'Utilization Review',
    summary:
      'Authorization and concurrent review support that advocates for medically necessary care at every level of behavioral health treatment.',
    description:
      'Our utilization review workflows are built for behavioral health—not general medical. From initial authorizations to continued-stay reviews, we help secure access, support appropriate lengths of stay, and reduce barriers that interrupt recovery.',
    image: IMAGES.session,
    includes: [
      'Initial prior authorizations for therapy, testing, IOP/PHP, residential, and SUD programs',
      'Concurrent and continued-stay reviews with clinical documentation guidance',
      'Authorization tracking tied to units, sessions, and level-of-care criteria',
      'Retro-authorization support and single-case agreement coordination when needed',
      'Appeal support when medically necessary care is reduced or denied',
    ],
    painPoints: [
      'Authorizations expiring mid-episode and creating unbillable days',
      'Clinical teams writing to payer templates instead of treating patients',
      'IOP/PHP and SUD levels of care stuck waiting on slow concurrent reviews',
    ],
  },
  {
    slug: 'claims-submission',
    title: 'Claims Submission & Coding',
    shortTitle: 'Claims Submission',
    summary:
      'Timely, compliant claim submission supported by behavioral health coding review and medical necessity checks.',
    description:
      'Clean claims start with specialty coding. We prepare and submit CMS-1500 and UB-04 claims with behavioral health CPT, HCPCS, and H-code fluency—including telehealth place-of-service and modifier rules that generalist billers routinely miss.',
    image: IMAGES.team,
    includes: [
      'Charge capture review and claim creation from your existing EHR workflow',
      'Behavioral health coding review (therapy, psychiatry, testing, group, SUD)',
      'Telehealth POS and modifier accuracy (02/10, 95, GT, FQ, and related rules)',
      'Payer-specific edit checks before submission',
      'Clearinghouse monitoring and rejection repair the same business day when possible',
    ],
    painPoints: [
      'High rejection rates from missing modifiers, NPI mismatches, or wrong POS',
      'Delayed submissions while clinical staff try to “fix the claim later”',
      'Downcoding and underpayment on complex BH encounters',
    ],
  },
  {
    slug: 'denial-management',
    title: 'Denial Management & Appeals',
    shortTitle: 'Denial Management',
    summary:
      'Root-cause denial work and parity-aware appeals that protect revenue and stop the same error from repeating.',
    description:
      'Every denial is categorized, investigated, and worked. We file timely appeals, identify process gaps, and implement corrective actions so recurring behavioral health denials—medical necessity, authorization, coding, and parity issues—do not quietly drain collections.',
    image: IMAGES.docs,
    includes: [
      'Denial triage by reason code and root cause',
      'Timely appeals with supporting clinical and administrative documentation',
      'Mental health parity (MHPAEA) awareness built into appeal strategy',
      'Payer escalation pathways when standard appeals stall',
      'Prevention feedback loops back into eligibility, coding, and auth workflows',
    ],
    painPoints: [
      'Denials sitting untouched past appeal deadlines',
      'The same authorization or coding error repeating every month',
      'Clinical leaders unsure whether a denial is clinical, administrative, or both',
    ],
  },
  {
    slug: 'ar-follow-up',
    title: 'A/R Follow-Up',
    shortTitle: 'A/R Follow-Up',
    summary:
      'Proactive aging review that resolves payer delays and recovers outstanding balances before they become write-offs.',
    description:
      'Outstanding claims do not age gracefully in behavioral health. We work aging inventories on a recurring cadence—statusing claims, calling payers, correcting defects, and pursuing reimbursement long after many practices have stopped looking.',
    image: IMAGES.team,
    includes: [
      'Structured A/R worklists by aging bucket and payer',
      'Claim status reviews and payer outreach',
      'Correction and resubmission of stalled claims',
      'Underpayment identification against contracted expectations',
      'Transparent aging reporting your leadership can act on',
    ],
    painPoints: [
      'Balances aging past 60–90 days with no owner',
      'Staff only working the newest claims while older dollars disappear',
      'No clear picture of what is truly collectible versus dead inventory',
    ],
  },
  {
    slug: 'credentialing-contracting',
    title: 'Credentialing & Contracting',
    shortTitle: 'Credentialing & Contracting',
    summary:
      'Provider enrollment, CAQH maintenance, revalidations, and contracting support—the foundation of payer access and revenue.',
    description:
      'Credentialing is revenue infrastructure. We help clinicians and facilities become and remain in-network, keep CAQH profiles current, manage revalidations, and reduce the billable weeks lost while new hires wait on panels.',
    image: IMAGES.clinic,
    includes: [
      'New provider enrollment and payer applications',
      'CAQH profile setup and ongoing maintenance',
      'Re-credentialing and revalidation tracking',
      'Contracting support and fee-schedule awareness',
      'Out-of-network positioning guidance when in-network access is delayed',
    ],
    painPoints: [
      'New clinicians sitting unbillable for months after hire',
      'Lapsed enrollments discovered only after claims deny',
      'No internal owner for CAQH, PECOS, or payer portal chores',
    ],
  },
  {
    slug: 'patient-billing',
    title: 'Patient Billing & Collections',
    shortTitle: 'Patient Billing',
    summary:
      'Clear, compassionate patient statements and follow-up that protect the therapeutic relationship while keeping balances current.',
    description:
      'Behavioral health patient billing requires professionalism and sensitivity. We manage statements, payment processing, and balance follow-up so patients understand responsibility without your clinical team becoming the collections department.',
    image: IMAGES.session,
    includes: [
      'Consistent patient statement cadence',
      'Secure payment options and payment plan coordination',
      'Balance explanations tied to verified benefits and EOBs',
      'Inbound patient billing support as an extension of your practice',
      'Professional outbound follow-up on past-due balances',
    ],
    painPoints: [
      'Front desk fielding angry balance calls with incomplete information',
      'Patient A/R growing while clinical staff avoid the conversation',
      'Statements that confuse rather than clarify responsibility',
    ],
  },
  {
    slug: 'reporting-analytics',
    title: 'Reporting & Revenue Analytics',
    shortTitle: 'Reporting & Analytics',
    summary:
      'Actionable insight on collections, denial trends, payer mix, and aging A/R—plain language your leadership can use.',
    description:
      'Meaningful reporting goes beyond spreadsheets. We deliver standardized and customized revenue reporting so practice owners and program leaders can see what is working, what is leaking, and where to focus next.',
    image: IMAGES.team,
    includes: [
      'Monthly performance reporting and KPI summaries',
      'Denial trend and payer mix visibility',
      'A/R aging analysis with collectibility context',
      'Standing review conversations with a named account contact',
      'Ad-hoc reporting for board, lender, or leadership needs',
    ],
    painPoints: [
      'Dashboards full of noise and no decisions',
      'No shared definition of clean claim, denial, or days in A/R',
      'Owners discovering cash-flow problems only when payroll is tight',
    ],
  },
  {
    slug: 'payment-posting',
    title: 'Payment Posting & Reconciliation',
    shortTitle: 'Payment Posting',
    summary:
      'ERA/EOB posting and deposit reconciliation that protects revenue integrity and surfaces underpayments early.',
    description:
      'Payments are not “done” when money hits the bank. We post ERAs and EOBs, reconcile deposits, review contractual adjustments, and pursue discrepancies so your organization receives what contracted rates and approved services support.',
    image: IMAGES.docs,
    includes: [
      'Daily ERA/EOB posting and reconciliation',
      'Contractual adjustment review',
      'Underpayment identification and follow-up',
      'Deposit matching and variance investigation',
      'Clean patient balance handoff after insurance adjudication',
    ],
    painPoints: [
      'Unposted payments creating false A/R and bad patient statements',
      'Underpayments buried in contractual write-offs',
      'Month-end closes delayed by reconciliation chaos',
    ],
  },
];

export const DIFFERENTIATORS = [
  {
    title: 'Behavioral health is all we do.',
    description:
      'Every workflow, coding strategy, authorization process, and payer conversation is built around therapy, psychiatry, psychological testing, IOP/PHP, and substance use treatment—not bolted onto a generalist medical billing stack.',
  },
  {
    title: 'Partner, not a black-box biller.',
    description:
      'You work with a dedicated account contact who understands your panel, your EHR, and your payers. We operate as your third-party, in-house revenue cycle team—responsive, transparent, and invested in the same outcomes you are.',
  },
  {
    title: 'Transparent, customized engagement.',
    description:
      'Most practices choose a percentage of collections so incentives stay aligned. Volume-friendly structures and scoped project work are available. Every engagement starts with a free revenue assessment and a written scope—published, not pitched.',
  },
];

export const AUDIENCES = [
  {
    title: 'Solo providers & therapists',
    description:
      'LPCs, LCSWs, LMFTs, psychologists, and psychiatrists in private practice who need a full revenue cycle partner without building an in-house billing department.',
  },
  {
    title: 'Group practices',
    description:
      'Growing counseling and therapy groups that need consistent cash flow, clean credentialing for new clinicians, and reporting that scales with the panel.',
  },
  {
    title: 'Clinics & outpatient programs',
    description:
      'Community mental health clinics, IOP/PHP programs, and SUD facilities with complex authorizations, medical necessity review, and multi-payer operations.',
  },
];

export const EXPERTISE = [
  'Mental health parity (MHPAEA) awareness built into appeals and payer conversations',
  'Telehealth fluency—place of service, modifiers, and documentation expectations done right',
  'Session- and unit-based authorization tracking that protects billable care',
  'Deep CPT and HCPCS familiarity across therapy, psychiatry, testing, group, and SUD services',
  'Works inside your EHR—SimplePractice, TherapyNotes, Valant, Kareo/Tebra, AdvancedMD, and more',
  'HIPAA-aligned workflows, Business Associate Agreements, and role-based access on every account',
];

export const PROCESS_STEPS = [
  {
    title: 'Free revenue health audit',
    description:
      'We review recent claims activity, aging A/R patterns, denial themes, and operational handoffs—then show you where revenue is leaking. No cost, no obligation.',
  },
  {
    title: 'Onboarding & readiness',
    description:
      'EHR access, fee schedules, clearinghouse and EFT setup, payer enrollments, and credentialing gaps are addressed so the transition is controlled—not chaotic.',
  },
  {
    title: 'We run the revenue cycle',
    description:
      'Eligibility, authorizations, claims, denials, A/R, patient billing, and reporting—owned daily by a team that only does behavioral health.',
  },
  {
    title: 'You stay informed and in control',
    description:
      'Standing reviews, plain-language reporting, and a named contact mean you always know what is moving, what is stuck, and what comes next.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'RevMedix cleaned up months of aging claims and gave our clinicians their time back. We finally have a partner that understands outpatient behavioral health—not a generalist queue.',
    name: 'Practice Director',
    role: 'Outpatient counseling group',
    note: 'Placeholder testimonial — replace with client-approved quote',
  },
  {
    quote:
      'Credentialing used to stall new hires. Their team owns CAQH, panels, and follow-ups end-to-end so we can onboard clinicians without losing billable weeks.',
    name: 'Clinical Owner',
    role: 'Multi-site therapy practice',
    note: 'Placeholder testimonial — replace with client-approved quote',
  },
  {
    quote:
      'Other billers treated us like a general medical office. RevMedix understands IOP authorizations and parity appeals. Denials are worked, and the monthly reports finally make sense.',
    name: 'Program Administrator',
    role: 'Behavioral health outpatient program',
    note: 'Placeholder testimonial — replace with client-approved quote',
  },
];

export const CASE_STUDIES = [
  {
    title: 'Outpatient group reclaiming aging inventory',
    setting: 'Multi-clinician counseling practice',
    challenge:
      'A growing outpatient group had aging balances, inconsistent denial follow-up, and no single owner for payer work after a staff transition.',
    approach:
      'RevMedix audited open inventory, prioritized collectible claims, stabilized eligibility and submission workflows, and installed recurring A/R and denial cadences with a named account contact.',
    outcome:
      'Leadership regained visibility into cash flow drivers, clinicians stopped absorbing billing tasks, and the practice established a sustainable handoff model for future growth.',
    note: 'Placeholder case study — replace with client-approved results',
  },
  {
    title: 'IOP program stabilizing authorizations',
    setting: 'Intensive outpatient / PHP program',
    challenge:
      'Authorization expirations and slow concurrent reviews were creating unbillable days and last-minute clinical documentation scrambles.',
    approach:
      'We mapped level-of-care authorization timelines, built tracking against units and review dates, and paired utilization review support with cleaner claim submission downstream.',
    outcome:
      'The program reduced interrupted episodes of care caused by admin lag and created a clearer bridge between clinical necessity and payer requirements.',
    note: 'Placeholder case study — replace with client-approved results',
  },
];

export const CREDENTIALS = [
  {
    title: 'HIPAA-aligned operations',
    detail: 'BAAs, encrypted systems, least-privilege access, and staff trained on behavioral health confidentiality',
  },
  {
    title: 'Specialty coding fluency',
    detail: 'ICD-10, CPT, and HCPCS expertise focused on mental health and substance use services',
  },
  {
    title: 'No long-term lock-in culture',
    detail: 'We earn the relationship through performance, transparency, and responsiveness',
  },
  {
    title: 'Dedicated account contact',
    detail: 'A real person who knows your payers, panel, and workflows—not a rotating ticket queue',
  },
];

export const FAQS = [
  {
    question: 'Do you only bill for behavioral health?',
    answer:
      'Yes. Behavioral health is all we do. Therapy, psychiatry, psychological testing, IOP/PHP, residential, and substance use treatment each come with unique coding, authorization, and parity rules. Specialization is the point—not a marketing line.',
  },
  {
    question: 'What EHR or practice management systems do you work with?',
    answer:
      'We work inside the system you already use whenever possible—including SimplePractice, TherapyNotes, Valant, Kareo/Tebra, AdvancedMD, and many other behavioral health platforms. There is no requirement to switch EHRs just to partner with us.',
  },
  {
    question: 'How do you charge for your services?',
    answer:
      'Most practices choose a straightforward percentage of collections so we only earn when you get paid. Scoped project work and flat structures can fit smaller or specialized needs. Every engagement starts with a free assessment and a written quote—no hidden fees and no pressure tactics.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'Timelines depend on credentialing status, EHR access, and payer setup. Many practices complete core onboarding within a few weeks. We sequence the transition so open claims and patient care are not left hanging.',
  },
  {
    question: 'How do you protect patient data?',
    answer:
      'We operate with HIPAA-aligned workflows end-to-end: encrypted systems, role-based access, signed Business Associate Agreements, and staff trained on the heightened confidentiality expectations that apply to behavioral health records.',
  },
  {
    question: 'Can you help with old or denied claims?',
    answer:
      'Yes. A/R recovery and denial appeals are core services. We audit aging claims, identify what remains collectible, appeal with supporting documentation, and close the process gaps that created the backlog.',
  },
  {
    question: 'Do you handle credentialing and contracting?',
    answer:
      'Yes. New provider credentialing, revalidations, CAQH maintenance, payer enrollment, and contracting support are available as part of full revenue cycle engagements and, in many cases, as scoped stand-alone work.',
  },
  {
    question: 'Do you work with solo providers as well as larger programs?',
    answer:
      'Yes. We support solo clinicians, group practices, community mental health clinics, IOP/PHP programs, SUD treatment organizations, and multi-site outpatient settings. The operating model scales; the specialty focus does not change.',
  },
];

export const RESOURCES = [
  {
  "slug": "spravato-billing-2026-denials-guide",
  "title": "SPRAVATO billing in 2026 and why your claims keep getting denied",
  "metaTitle": "SPRAVATO Billing in 2026 Codes Denials and REMS Guide | RevMedix",
  "category": "SPRAVATO billing",
  "date": "December 14, 2026",
  "isoDate": "2026-12-14",
  "readTime": "11 min read",
  "author": "RevMedix Solutions billing team",
  "cover": {
    "src": "/blog/spravato-billing-2026-cover.svg",
    "alt": "SPRAVATO billing in 2026 with the codes J0013 G2082 and G2083",
    "width": 1200,
    "height": 630
  },
  "summary": "Claims denied after a two hour session. Learn what changed in 2026, which code each payer expects, and the REMS records that protect every SPRAVATO claim.",
  "highlights": [
    "Use J0013 per milligram for payers that need it and G2082 or G2083 for Medicare",
    "Match every claim to the authorization before it is sent",
    "Keep REMS enrollment and monitoring records in every chart"
  ],
  "blocks": [
    {
      "type": "p",
      "text": "You did the hard part. Your clinic is REMS certified, your team is trained, and patients sit in your treatment room for a full two hours at every session. Then the payments come back short, or a claim is denied weeks after the treatment already happened. For a service that ties up a room and a staff member for two hours, every denied claim hurts twice. You lose the revenue and you lose the time that could have gone to another patient."
    },
    {
      "type": "p",
      "text": "This guide is written for psychiatrists, nurse practitioners and practice managers who run SPRAVATO programs. It explains why claims get denied, what changed in 2026, which code to use for each type of payer, and the documentation and habits that keep claims paid the first time."
    },
    {
      "type": "callout",
      "tone": "pain",
      "title": "Does this sound like your week",
      "items": [
        "A two hour session was delivered and the claim came back denied.",
        "The prior authorization was approved but the claim was still rejected.",
        "Nobody is fully sure which code to use now that S0013 is gone.",
        "Your team spends hours on REMS paperwork and still worries something is missing.",
        "Cash is tied up in the drug you already bought while appeals drag on."
      ]
    },
    {
      "type": "h2",
      "text": "Why SPRAVATO billing hurts more than other services"
    },
    {
      "type": "p",
      "text": "Most behavioral health services are billed once the visit is finished. SPRAVATO asks your billing process to get five things right at the same time."
    },
    {
      "type": "ul",
      "items": [
        "The right benefit. Some plans pay through the medical benefit and others through the pharmacy benefit. Billing the wrong one, or both, leads to rejections and payments taken back.",
        "Cash tied up in the drug. When you buy and bill, you pay for the medication first and wait for the payer to reimburse you. A denial leaves that money stuck.",
        "Documentation tied to payment. The REMS monitoring record is a safety requirement, and payers also look for it when they review a claim.",
        "Dose based coding. Codes and units must match the milligrams actually given, and they must match the authorization.",
        "Payers that move at different speeds. The same session can be billed differently depending on the plan, and some payers update their systems later than others."
      ]
    },
    {
      "type": "h2",
      "text": "What changed in 2026"
    },
    {
      "type": "p",
      "text": "On January 1, 2026, CMS discontinued the temporary HCPCS code S0013 and replaced it with J0013, which describes esketamine nasal spray per 1 mg. Claims sent with S0013 for 2026 dates of service are likely to be rejected."
    },
    {
      "type": "p",
      "text": "Medicare did not change. Medicare and Medicare Advantage plans continue to use the bundled codes G2082 for sessions up to 56 mg and G2083 for sessions above 56 mg. Blue Cross Blue Shield of Michigan, in guidance revised in March 2026, tells providers to bill Medicare Advantage members with G2082 and G2083 and to bill commercial members with J0013, one unit for each milligram given. The same guidance says the G codes are not payable for commercial members."
    },
    {
      "type": "p",
      "text": "That is one payer, and rules differ from plan to plan. This is why the first step is always to read the current written policy of every payer you bill."
    },
    {
      "type": "image",
      "src": "/blog/spravato-code-map.svg",
      "alt": "Diagram showing which SPRAVATO billing code applies to Medicare, commercial and Medicaid plans, and TRICARE",
      "caption": "Which code applies depends on who pays. Always confirm with the payer.",
      "width": 1200,
      "height": 720
    },
    {
      "type": "h3",
      "text": "How the codes work"
    },
    {
      "type": "table",
      "headers": [
        "Payer type",
        "Code",
        "Units",
        "What it covers"
      ],
      "rows": [
        [
          "Medicare and Medicare Advantage",
          "G2082 for up to 56 mg and G2083 for above 56 mg",
          "1 unit",
          "The drug, the administration and the two hour observation"
        ],
        [
          "Commercial plans and many Medicaid plans",
          "J0013",
          "1 unit for each mg, so 56 or 84 units",
          "The drug only. Administration and observation follow each payer policy"
        ],
        [
          "TRICARE",
          "G2082 and G2083",
          "1 unit",
          "Buy and bill only. S0013 is not reimbursable"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Two details cause quiet denials. First, G2082 and G2083 are for established patients, so the first visit may need a different billing approach. Second, do not report prolonged service codes such as 99417 or G2212 together with G2082 or G2083, because the observation time is already included."
    },
    {
      "type": "callout",
      "tone": "warn",
      "title": "Check your authorizations now",
      "text": "If a prior authorization was approved before 2026 under the old code S0013, ask the payer whether it carries over to J0013. An authorization that names a different code or a different dose than the one on the claim is one of the easiest ways to lose a payment."
    },
    {
      "type": "h2",
      "text": "REMS documentation that protects every claim"
    },
    {
      "type": "p",
      "text": "SPRAVATO is available only through a restricted FDA safety program called the SPRAVATO REMS. The program has been updated several times, including changes in 2026, so always download the current forms from the official REMS website instead of reusing old copies. In practice, six items sit behind almost every clean claim."
    },
    {
      "type": "checklist",
      "title": "Keep these in the chart for every session",
      "items": [
        "The clinic is REMS certified and the certification is current",
        "The patient is enrolled before the first dose with the Patient Enrollment Form",
        "The dose is taken in the clinic under direct observation",
        "Monitoring lasts at least two hours, with blood pressure and pulse oximetry recorded, and the start time and end time are written down",
        "The provider documents that the patient is clinically stable before discharge",
        "The Patient Monitoring Form is completed, with the outcome fields filled in, and submitted"
      ]
    },
    {
      "type": "p",
      "text": "The manufacturer follows up with a clinic when monitoring forms do not arrive within 60 days of a patient enrolling, and payers may treat a missing form or missing time stamps as incomplete documentation. A claim can be perfectly coded and still lose payment because the chart does not prove the two hours happened."
    },
    {
      "type": "image",
      "src": "/blog/spravato-claim-workflow.svg",
      "alt": "Eight step SPRAVATO workflow from verifying benefits to working the payment",
      "caption": "Eight checkpoints that protect a SPRAVATO claim from the first call to payment.",
      "width": 1200,
      "height": 600
    },
    {
      "type": "h2",
      "text": "Seven reasons SPRAVATO claims get denied and how to fix each one"
    },
    {
      "type": "h3",
      "text": "1. No prior authorization or an expired one"
    },
    {
      "type": "p",
      "text": "This is the most common and the most preventable cause. Authorizations carry start dates, end dates and an approved number of visits. Sessions delivered after the end date, or beyond the visit count, are denied even though the patient qualified. The fix is an authorization tracker with expiry dates, and renewal requests that start well before the last approved session."
    },
    {
      "type": "h3",
      "text": "2. The authorization does not match the claim"
    },
    {
      "type": "p",
      "text": "The authorization names one dose or one code and the claim shows another. Examples include an approval written under S0013 with a claim sent under J0013, or billed units that go beyond the approved dose. The fix is to compare the authorization to the claim before it leaves your office."
    },
    {
      "type": "h3",
      "text": "3. The wrong code for the payer"
    },
    {
      "type": "p",
      "text": "Medicare and Medicare Advantage expect G2082 or G2083. Many commercial and Medicaid plans expect J0013 with observation handled under their own rules. Sending the Medicare code to a commercial plan, or the reverse, is a common reason for rejection. The fix is a payer code matrix that your billers update every time a payer changes its policy."
    },
    {
      "type": "h3",
      "text": "4. Unit errors on J0013"
    },
    {
      "type": "p",
      "text": "J0013 is billed per milligram, so a 56 mg dose is 56 units and an 84 mg dose is 84 units. Billing one unit per device, or entering the wrong number, causes underpayment or denial. The fix is to reconcile the units on every claim to the dose written in the session note."
    },
    {
      "type": "h3",
      "text": "5. Weak documentation of treatment resistant depression"
    },
    {
      "type": "p",
      "text": "Many payers expect proof that the patient did not respond to at least two oral antidepressants, along with the diagnosis, the dates and the doses tried. If that history is scattered across old notes, the request or the claim is denied for medical necessity. The fix is a one page treatment history in the chart that lists each medication, dose, dates and outcome."
    },
    {
      "type": "h3",
      "text": "6. Missing REMS records"
    },
    {
      "type": "p",
      "text": "No enrollment proof, no monitoring end time or no monitoring form invites an incomplete documentation denial. The fix is a check before billing that confirms each of these items is in the chart before the claim is released."
    },
    {
      "type": "h3",
      "text": "7. Billing the wrong benefit or both"
    },
    {
      "type": "p",
      "text": "When a specialty pharmacy supplies the drug, also billing the drug to the medical benefit can create duplicate payment problems. When the clinic buys the drug, the pharmacy route does not apply. The fix is to confirm at verification which route the plan requires and to note it on the account."
    },
    {
      "type": "h2",
      "text": "A pre session checklist for your front desk and billers"
    },
    {
      "type": "checklist",
      "title": "Complete this before the patient sits down",
      "items": [
        "Coverage is active and the benefit route is confirmed",
        "Prior authorization is active, covers this date and matches the dose",
        "REMS enrollment is on file",
        "The payer code matrix shows the right code for this plan",
        "The monitoring form and time record are ready",
        "The patient is established, or a plan for first visit billing is set"
      ]
    },
    {
      "type": "h2",
      "text": "What to do when a claim is denied"
    },
    {
      "type": "ol",
      "items": [
        "Read the denial reason and remark code before doing anything else.",
        "Match the reason to one of the seven causes above to find the root problem.",
        "If the cause is a simple error such as units or codes, correct the claim and resubmit it.",
        "If the cause is medical necessity or authorization, prepare an appeal with supporting records.",
        "Write down the appeal deadline the day the denial arrives and put it on a calendar.",
        "Record the cause so the same denial does not happen again."
      ]
    },
    {
      "type": "h3",
      "text": "What a strong appeal letter includes"
    },
    {
      "type": "ul",
      "items": [
        "The diagnosis and its severity",
        "The medications tried, with doses and dates, and why each one was stopped",
        "The dose plan and why it is appropriate for the patient",
        "Proof of REMS compliance, including enrollment and monitoring records",
        "A clear request that names the claim and the date of service"
      ]
    },
    {
      "type": "h2",
      "text": "Numbers to watch every month"
    },
    {
      "type": "p",
      "text": "You cannot fix what you do not measure. Review these numbers every month and look for patterns by payer."
    },
    {
      "type": "ul",
      "items": [
        "First pass acceptance rate for SPRAVATO claims",
        "Denial rate by payer and by reason",
        "Authorizations that expire in the next 30 days",
        "Days in AR for SPRAVATO claims",
        "Payments that came in below the expected rate"
      ]
    },
    {
      "type": "h2",
      "text": "Should you handle this in house"
    },
    {
      "type": "p",
      "text": "Some practices manage SPRAVATO billing well with a trained biller on staff. It works when volume is small and one person owns authorizations, coding and follow up. It breaks down when that person is also answering phones, when a payer changes a code, or when someone goes on leave and authorizations quietly expire."
    },
    {
      "type": "p",
      "text": "RevMedix works with behavioral health, TMS and SPRAVATO practices every day. We verify benefits, manage authorizations, check every claim against the authorization and the chart, and follow every denial through to payment. If you are not sure where your claims are leaking, a free billing audit is the fastest way to find out."
    }
  ],
  "faq": [
    {
      "question": "What is the 2026 HCPCS code for SPRAVATO",
      "answer": "J0013, which describes esketamine nasal spray per 1 mg, replaced S0013 on January 1, 2026 for payers that bill the drug separately. Medicare and Medicare Advantage continue to use G2082 and G2083."
    },
    {
      "question": "How many units of J0013 should I bill",
      "answer": "Bill one unit for each milligram given. A 56 mg dose is 56 units and an 84 mg dose is 84 units."
    },
    {
      "question": "Can I bill G2082 or G2083 to commercial plans",
      "answer": "Often not. Some commercial payers, such as Blue Cross Blue Shield of Michigan, say these codes are not payable for commercial members. Follow the written policy of each payer."
    },
    {
      "question": "How long must a patient be monitored after SPRAVATO",
      "answer": "The REMS requires monitoring for at least two hours after administration. The provider decides when the patient is clinically stable enough to leave."
    },
    {
      "question": "Does SPRAVATO need prior authorization",
      "answer": "Many payers require it. Requests commonly ask for proof that the patient did not respond to at least two oral antidepressants, but criteria vary by payer and plan."
    },
    {
      "question": "Can SPRAVATO be used without an oral antidepressant",
      "answer": "Yes. In January 2025 the FDA approved SPRAVATO as a monotherapy for adults with treatment resistant depression. Payer policies may still ask for specific criteria, so confirm before treatment."
    },
    {
      "question": "Who can help with SPRAVATO billing",
      "answer": "RevMedix Solutions handles eligibility, prior authorization, claims, denials and follow up for SPRAVATO and TMS practices. You can request a free billing audit from the contact page."
    }
  ],
  "sources": [
    {
      "label": "FDA approval letter for the March 2025 SPRAVATO REMS modification",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/211243Orig1s021ltr.pdf"
    },
    {
      "label": "Johnson and Johnson announcement of the January 2025 SPRAVATO monotherapy approval",
      "url": "https://www.jnj.com/innovativemedicine/us/news-center/neuroscience/spravato-esketamine-approved-in-the-u-s-as-the-first-and-only-monotherapy-for-adults-with-treatment-resistant-depression"
    },
    {
      "label": "Blue Cross Blue Shield of Michigan SPRAVATO purchasing and billing information revised March 2026",
      "url": "https://authorizations.bcbsm.com/docs/spravato-purchasing-billing.pdf"
    }
  ],
  "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer and the official REMS program."
},
  {
    "slug": "why-behavioral-health-claims-get-denied",
    "title": "Why behavioral health claims get denied: 7 common causes and how to fix them",
    "category": "Billing insights",
    "date": "December 11, 2026",
    "summary": "Most denials are preventable. Here are the seven causes we see most in behavioral health billing and a practical fix for each.",
    "intro": "A denied claim is not just a delay. It means rework, lost time and, if nobody follows up, revenue you earned but never collected. The good news is that most denials come from a small set of repeat causes, and each one can be prevented with a simple process.",
    "sections": [
        {
            "heading": "1. Coverage was not verified",
            "text": "A policy that is inactive, switched plans, or has separate behavioral health benefits will deny a perfectly coded claim. Fix: verify active coverage, plan type and behavioral health benefits before the first visit and again at the start of each treatment series."
        },
        {
            "heading": "2. Prior authorization was missing or expired",
            "text": "Services such as TMS and SPRAVATO commonly require authorization, and requirements differ by payer and plan. Fix: track every authorization with its dates and approved visit count, and renew before it runs out."
        },
        {
            "heading": "3. Patient or insurance details do not match",
            "text": "A misspelled name, a wrong date of birth or an old member ID is enough for a rejection. Fix: check ID cards and demographics at every visit and correct records right away."
        },
        {
            "heading": "4. Coding errors and missing modifiers",
            "text": "Time-based psychotherapy codes, add-on codes and modifiers have to match what was documented and what the payer expects. Fix: review coding against documentation before submission, and keep your team current on payer rules."
        },
        {
            "heading": "5. Medical necessity is not supported",
            "text": "Claims can be denied when the diagnosis or notes do not support the service billed. Fix: make sure documentation clearly supports the diagnosis, the treatment and the frequency."
        },
        {
            "heading": "6. Timely filing was missed",
            "text": "Every payer sets a deadline for submitting claims and for filing appeals. Fix: submit claims promptly, monitor unpaid claims weekly, and keep a calendar of payer deadlines."
        },
        {
            "heading": "7. Denials are never worked",
            "text": "Many denials are fixable, but only if someone follows up. Fix: log every denial with its reason, correct and resubmit or appeal quickly, and look for patterns by payer so the same denial does not repeat."
        }
    ],
    "closing": "If you would like an outside review of where your claims are getting stuck, RevMedix offers a free billing audit. We will look at your denials and underpayments and show you what is fixable.",
    "highlights": [
        "Verify coverage and authorizations before treatment starts",
        "Check demographics and coding before every submission",
        "Work every denial and track patterns by payer"
    ],
    "body": "Most denials are preventable. Here are the seven causes we see most in behavioral health billing and a practical fix for each."
},
  {
    slug: 'spravato',
    title: 'Spravato (esketamine) billing',
    category: 'Specialty service lines',
    summary:
      'Billing and authorization considerations for Spravato treatment programs, including REMS-aware workflows and facility-based claim patterns.',
    highlights: [
      'Prior authorization and medical necessity documentation support for treatment courses',
      'Facility vs. professional claim coordination and place-of-service accuracy',
      'Session/unit tracking across induction and maintenance phases',
      'Denial patterns common to esketamine programs and appeal pathways',
    ],
    body: 'Spravato programs combine clinical protocols with payer rules that generalist billers often miss. RevMedix helps practices structure eligibility, authorization, claim submission, and A/R follow-up around the realities of REMS-supported administration, observation time, and multi-visit treatment courses—so revenue keeps pace with care delivery.',
  },
  {
    slug: 'tms',
    title: 'TMS (Transcranial Magnetic Stimulation)',
    category: 'Specialty service lines',
    summary:
      'Revenue cycle guidance for TMS programs: mapping, authorizations, treatment-series claims, and payer-specific coding expectations.',
    highlights: [
      'Benefit verification for TMS medical necessity criteria',
      'Authorization management across full treatment series',
      'Coding and modifier review for mapping and treatment sessions',
      'Underpayment and denial monitoring unique to device-based BH services',
    ],
    body: 'TMS revenue depends on clean series management—not one-off claims. We support practices with eligibility tied to payer criteria, authorization tracking through the full course, disciplined claim submission, and follow-up when payers stall mid-series. The goal is predictable cash flow while clinicians stay focused on outcomes.',
  },
  {
    slug: 'therapy',
    title: 'Outpatient therapy & psychiatry',
    category: 'Core behavioral health',
    summary:
      'Session-based billing for individual, family, group, and psychiatric services—including telehealth modifiers and parity-aware appeals.',
    highlights: [
      'Eligibility and session-limit tracking before and during care',
      'Telehealth POS and modifier accuracy (02/10, 95, GT, FQ, and related rules)',
      'Clean claims for therapy, E/M, testing, and collaborative care patterns',
      'Patient statements that protect the therapeutic relationship',
    ],
    body: 'Outpatient therapy and psychiatry live on session cadence, parity rules, and payer quirks. RevMedix runs eligibility, claims, denials, patient billing, and reporting as one system so solo clinicians and group practices are not forced to become their own billing department.',
  },
  {
    slug: 'substance-abuse',
    title: 'Substance use disorder (SUD) programs',
    category: 'Levels of care',
    summary:
      'Authorization-heavy SUD billing support across outpatient, IOP/PHP, and higher levels of care with concurrent review discipline.',
    highlights: [
      'Level-of-care authorization and continued-stay review support',
      'H-code and SUD coding fluency with medical necessity alignment',
      'Unbillable-day prevention through unit and date tracking',
      'Multi-payer operations for commercial, Medicaid, and carve-out plans',
    ],
    body: 'SUD programs lose revenue when authorizations lapse or concurrent reviews lag. We pair utilization review support with claims, denial management, and A/R work so IOP/PHP and related levels of care stay billable without clinical teams living in payer portals.',
  },
  {
    slug: 'preventing-claim-denials',
    title: 'How to prevent claim denials in behavioral health',
    category: 'Billing insights',
    summary:
      'Most avoidable denials start at intake. Here is where to look first and how to stop them before a claim is sent.',
    highlights: [
      'Verify coverage and behavioral health benefits before the first visit',
      'Confirm prior authorization requirements for each plan and service',
      'Check demographics and insurance IDs at every visit',
      'Review claims for errors before submission, not after denial',
    ],
    body: 'Denials are expensive because they add rework, delay payment, and sometimes never get appealed. The cheapest place to fix a denial is before it exists. Practices that standardize eligibility checks, authorization tracking, and pre-submission claim review see fewer avoidable rejections, and they spend less time chasing payers for money they already earned.',
  },
  {
    slug: 'eligibility-verification-first-step',
    title: 'Why eligibility verification comes before everything else',
    category: 'Billing insights',
    summary:
      'Revenue cycle performance starts before treatment. A short verification step prevents weeks of back-end rework.',
    highlights: [
      'Confirm the policy is active and identify the exact plan',
      'Check behavioral health benefits separately from medical benefits',
      'Note copays, deductibles, and session limits up front',
      'Confirm in-network or out-of-network status before care begins',
    ],
    body: 'Bad front-end information creates back-end denials. A wrong member ID, a lapsed policy, or an unchecked session limit can turn a covered visit into an unpaid claim. Verifying benefits before the visit gives your team and your patient accurate expectations, and it gives your claims the best chance of being paid correctly the first time.',
  },
  {
    slug: 'catching-underpayments',
    title: 'Paid is not the same as properly paid: catching underpayments',
    category: 'Billing insights',
    summary:
      'A payment arriving does not prove it was correct. Comparing payments to expected reimbursement recovers money that is easy to miss.',
    highlights: [
      'Compare each payment to your contracted or expected rate',
      'Flag short-paid lines for follow-up instead of writing them off',
      'Track patterns by payer and service to find recurring issues',
      'Review adjustments to make sure they are valid',
    ],
    body: 'Many practices only look at denials, and underpayments slip through because the claim shows as paid. Systematically comparing payments with what you should have received turns up short payments, incorrect adjustments, and payer errors. Over a year, small gaps on many claims add up to meaningful revenue.',
  },
  {
    slug: 'in-network-vs-out-of-network',
    title: 'In-network vs. out-of-network: what psychiatry practices should weigh',
    category: 'Billing insights',
    summary:
      'The right network strategy depends on your patients, your payers, and how you want to get paid.',
    highlights: [
      'In-network typically means contracted rates and steadier patient volume',
      'Out-of-network can mean higher per-visit revenue but more patient cost friction',
      'Credentialing takes time, so plan enrollment well before you need it',
      'Benefits verification matters even more when you are out-of-network',
    ],
    body: 'There is no single right answer. Some practices thrive in-network with strong credentialing and efficient billing. Others stay out-of-network and rely on clear patient communication and accurate benefit checks. What matters is making the choice deliberately, then building your billing process around it.',
  },
  {
    slug: 'clean-claims-before-submission',
    title: 'Clean claims: why scrubbing before submission pays off',
    category: 'Billing insights',
    summary:
      'Catching errors before a payer sees them is faster and cheaper than correcting them afterward.',
    highlights: [
      'Check codes, modifiers, and diagnosis pairing before sending',
      'Confirm patient and insurance details match the payer record',
      'Make sure required authorizations are attached or referenced',
      'Track first-pass acceptance to see whether your process is improving',
    ],
    body: 'A clean claim is one that is accepted and paid on the first submission. Claim scrubbing, which is a systematic review for common errors, reduces rejections and shortens the time between treatment and payment. It is one of the simplest ways to improve cash flow without changing how you deliver care.',
  },
];

export const CAREERS = [
  {
    slug: 'business-development-specialist',
    title: 'Business Development Specialist',
    summary:
      'Introduce RevMedix to psychiatrists, nurse practitioners, and TMS and SPRAVATO practices, and help bring new providers on board.',
    requirements: [
      '2+ years of experience in business development or sales',
      'Healthcare, medical billing, or RCM background preferred',
      'Clear written and spoken English',
      'Comfortable working with US healthcare providers',
    ],
  },
];

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Services',
    to: '/services',
    children: SERVICES.map((s) => ({ label: s.shortTitle, to: `/services/${s.slug}` })),
  },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Process', to: '/process' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];
