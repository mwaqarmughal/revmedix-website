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
