// Blog posts. Add a new post by copying one entry in this list.
import { markdownPosts } from './markdownPosts';
import img_claim_journey from '@/assets/blog/claim-journey.svg';
import img_clean_claims_cover from '@/assets/blog/clean-claims-cover.png';
import img_denials_cover from '@/assets/blog/denials-cover.png';
import img_eligibility_cover from '@/assets/blog/eligibility-cover.png';
import img_eligibility_timeline from '@/assets/blog/eligibility-timeline.svg';
import img_network_cover from '@/assets/blog/network-cover.png';
import img_prevention_cover from '@/assets/blog/prevention-cover.png';
import img_prevention_stages from '@/assets/blog/prevention-stages.svg';
import img_spravato_claim_workflow from '@/assets/blog/spravato-claim-workflow.svg';
import img_spravato_code_map from '@/assets/blog/spravato-code-map.svg';
import img_spravato_guide_cover from '@/assets/blog/spravato-guide-cover.png';
import img_spravato_program_cover from '@/assets/blog/spravato-program-cover.png';
import img_spravato_timeline from '@/assets/blog/spravato-timeline.svg';
import img_sud_cover from '@/assets/blog/sud-cover.png';
import img_sud_levels from '@/assets/blog/sud-levels.svg';
import img_therapy_cover from '@/assets/blog/therapy-cover.png';
import img_therapy_time_bands from '@/assets/blog/therapy-time-bands.svg';
import img_tms_course from '@/assets/blog/tms-course.svg';
import img_tms_cover from '@/assets/blog/tms-cover.png';
import img_underpayment_loop from '@/assets/blog/underpayment-loop.svg';
import img_underpayments_cover from '@/assets/blog/underpayments-cover.png';

const CODE_POSTS = [
  {
    "slug": "spravato-billing-2026-denials-guide",
    "title": "SPRAVATO billing in 2026 and why your claims keep getting denied",
    "metaTitle": "SPRAVATO Billing in 2026 Codes Denials and REMS Guide | RevMedix",
    "category": "SPRAVATO billing",
    "date": "December 14, 2026",
    "isoDate": "2026-12-14",
    "readTime": "10 min read",
    "author": "RevMedix Solutions billing team",
    "cover": {
      "src": img_spravato_guide_cover,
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
        "src": img_spravato_code_map,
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
        "src": img_spravato_claim_workflow,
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
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer and the official REMS program.",
    "related": [
      "spravato",
      "tms"
    ],
    "words": 2005,
    "body": "Claims denied after a two hour session. Learn what changed in 2026, which code each payer expects, and the REMS records that protect every SPRAVATO claim."
  },
  {
    "slug": "tms",
    "category": "TMS billing",
    "title": "TMS billing in 2026 and how to protect every session in a treatment course",
    "metaTitle": "TMS Billing Guide 90867 90868 90869 and Authorizations | RevMedix",
    "metaDescription": "A TMS course is 30 or more sessions. Learn the right codes, how to track authorizations and why claims are denied in the middle of a course.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "A patient is halfway through TMS when the payer says the authorization has ended. Here is how to bill 90867, 90868 and 90869 and protect the whole course.",
    "highlights": [
      "Bill 90867 once per course and use 90868 for later sessions",
      "Track sessions used against sessions approved for every patient",
      "Bill 90869 only on days the motor threshold is redetermined"
    ],
    "cover": {
      "src": img_tms_cover,
      "alt": "TMS billing in 2026 with the codes 90867 90868 and 90869",
      "width": 1200,
      "height": 630
    },
    "related": [
      "why-behavioral-health-claims-get-denied",
      "clean-claims-before-submission"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "A patient is halfway through TMS treatment when the payer says the authorization has run out. Sessions you already delivered are now at risk, the patient is worried about stopping, and your front desk is on hold again. TMS is built on a long series of visits, so one weak link in the series can put a large amount of revenue at risk."
      },
      {
        "type": "p",
        "text": "This guide covers the codes, the authorization steps, the documentation payers ask for and the denial patterns we see most often in TMS billing."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "The authorization ended before the treatment course did.",
          "Someone billed the initial TMS code more than once.",
          "A session with a motor threshold change was denied or paid at the wrong rate.",
          "The payer asked for a new letter of medical necessity halfway through the course.",
          "Taper or maintenance sessions were treated as part of the course when they were never approved."
        ]
      },
      {
        "type": "h2",
        "text": "Why TMS billing is a series problem"
      },
      {
        "type": "p",
        "text": "Most services are billed one visit at a time. TMS is a course of daily sessions, usually about 30 to 36 in a standard series, and payers authorize it as a set number of sessions inside a date window. Every claim has to fit inside that window and inside that count. If the practice does not track both, claims start failing late in the course, when the most revenue is exposed."
      },
      {
        "type": "h2",
        "text": "The three TMS codes and when each one applies"
      },
      {
        "type": "table",
        "headers": [
          "Code",
          "What it describes",
          "How often"
        ],
        "rows": [
          [
            "90867",
            "Initial treatment including cortical mapping, motor threshold determination, delivery and management",
            "Once at the start of a course"
          ],
          [
            "90868",
            "Subsequent delivery and management for one session",
            "Each later routine session"
          ],
          [
            "90869",
            "Subsequent motor threshold redetermination with delivery and management",
            "Only on days the threshold is checked again, in place of 90868"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Three rules prevent most coding errors. Bill 90867 once per course. Never bill 90868 and 90869 for the same session. Bill only one TMS session per day."
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Payer rules differ",
        "text": "Some payers limit how many redetermination sessions they pay, and some require authorization for the subsequent session codes and not only for the initial series. Confirm what each payer approves before the first treatment."
      },
      {
        "type": "h2",
        "text": "What payers want before they authorize a course"
      },
      {
        "type": "p",
        "text": "Authorization decisions rest on the strength of the chart. Prepare the packet before the first call to the payer so the request is approved the first time."
      },
      {
        "type": "checklist",
        "title": "TMS authorization packet",
        "items": [
          "A psychiatric evaluation that confirms the diagnosis",
          "A full medication history with each antidepressant tried, the dose, the length of the trial and why it stopped",
          "Scores from a validated depression rating scale such as the PHQ 9",
          "A letter of medical necessity from the treating provider",
          "The treatment plan including the device, the protocol, the number of sessions and any taper",
          "The history of any earlier TMS treatment and the result"
        ]
      },
      {
        "type": "p",
        "text": "Medicare is different. Original Medicare coverage follows local coverage rules and generally does not use prior authorization, but the chart must meet the coverage criteria. Medicare Advantage plans and most commercial plans often do require authorization."
      },
      {
        "type": "image",
        "src": img_tms_course,
        "alt": "Steps that protect a TMS treatment course from evaluation to closeout",
        "caption": "Eight checkpoints that keep a TMS course billable from the first visit to the last.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "h2",
        "text": "Seven reasons TMS claims get denied and how to fix each one"
      },
      {
        "type": "h3",
        "text": "1. Treatment started before the authorization was approved"
      },
      {
        "type": "p",
        "text": "Sessions delivered before the approval date are rarely paid. This usually happens when an approval was promised by phone but never recorded. The fix is a hard rule that session one is not scheduled until the authorization number and date range are on the account."
      },
      {
        "type": "h3",
        "text": "2. Sessions go beyond the approved count or dates"
      },
      {
        "type": "p",
        "text": "Authorizations cover a set number of sessions inside a date range. Claims after either limit are denied. The fix is a tracker that shows sessions used, sessions left and the end date for every patient, with an alert when five sessions remain."
      },
      {
        "type": "h3",
        "text": "3. The initial code is billed more than once"
      },
      {
        "type": "p",
        "text": "Staff who are new to TMS sometimes bill 90867 for every visit. The fix is a billing system rule that allows 90867 only on the first session of a course and defaults every later session to 90868."
      },
      {
        "type": "h3",
        "text": "4. 90868 and 90869 are billed for the same session"
      },
      {
        "type": "p",
        "text": "On a day the motor threshold is redetermined, 90869 replaces 90868. Billing both causes a denial or a recoupment later. The fix is to choose the code from the session note and to document the reason for each redetermination."
      },
      {
        "type": "h3",
        "text": "5. Taper and maintenance sessions were never approved"
      },
      {
        "type": "p",
        "text": "Many plans authorize an acute course only. Later sessions need their own approval and their own medical necessity. The fix is to ask for taper sessions at the start, document response with rating scales and request more sessions before the current approval ends."
      },
      {
        "type": "h3",
        "text": "6. An evaluation and management visit is billed without support"
      },
      {
        "type": "p",
        "text": "An E and M visit on the same day as TMS is paid only when separately identifiable work is documented, usually with modifier 25, and plans limit how many such visits they allow in a course. The fix is to bill these visits only when the note supports them and to check the limit of each payer."
      },
      {
        "type": "h3",
        "text": "7. The diagnosis on the claim does not match the approval"
      },
      {
        "type": "p",
        "text": "Payer policies name the diagnoses and the severity that qualify for TMS. A claim with a different diagnosis than the approved request can be denied. The fix is to use the approved diagnosis on every claim in the series."
      },
      {
        "type": "h2",
        "text": "A weekly routine that keeps a course on track"
      },
      {
        "type": "ol",
        "items": [
          "Review every active TMS course and compare sessions used to sessions approved.",
          "List the courses that will end within two weeks and start reauthorization or closeout.",
          "Check that each session note shows the date, the device settings, the code and the provider.",
          "Reconcile the claims for the week to the authorization before they are released.",
          "Work every denied claim in the same week it arrives."
        ]
      },
      {
        "type": "h3",
        "text": "What to do when a payer stalls in the middle of a course"
      },
      {
        "type": "ul",
        "items": [
          "Ask for the exact reason and the name of the reviewer.",
          "Request a peer to peer review when the issue is medical necessity.",
          "Send updated rating scale scores that show how the patient is responding.",
          "Ask for continued authorization before the current one ends.",
          "Keep the patient informed so treatment does not stop without a plan."
        ]
      },
      {
        "type": "h2",
        "text": "Numbers to watch every month"
      },
      {
        "type": "ul",
        "items": [
          "Sessions authorized versus sessions delivered for every active patient",
          "First pass acceptance rate for 90867 and 90868",
          "Denials by payer and by reason",
          "Days from session to payment",
          "Courses with fewer than five sessions left"
        ]
      },
      {
        "type": "h2",
        "text": "Should you handle TMS billing in house"
      },
      {
        "type": "p",
        "text": "A trained biller can manage TMS well when volume is low and one person owns authorizations, coding and follow up. The risk appears when that person is away or a payer changes a rule, because a missed expiry date affects many sessions at once. RevMedix manages TMS billing every day, from eligibility and authorization to claims and denials. A free billing audit is the quickest way to see where your courses are exposed."
      }
    ],
    "faq": [
      {
        "question": "How many sessions are in a TMS course",
        "answer": "A standard course is commonly about 30 to 36 sessions. Payers approve a specific number inside a date range, so confirm the exact count and dates for each patient."
      },
      {
        "question": "Can I bill 90867 for every session",
        "answer": "No. 90867 is the initial code and is billed once per course. Later sessions use 90868, or 90869 on days the motor threshold is redetermined."
      },
      {
        "question": "When do I use 90869",
        "answer": "Use 90869 only on a day the motor threshold is redetermined along with treatment. It takes the place of 90868 for that session and the two are not billed together."
      },
      {
        "question": "Does Medicare require prior authorization for TMS",
        "answer": "Original Medicare generally does not, but the chart must meet local coverage criteria. Medicare Advantage and most commercial plans usually require authorization."
      },
      {
        "question": "Can I bill two TMS sessions in one day",
        "answer": "Generally no. Plans pay one TMS session per day, and any exception depends on the written policy of the payer."
      },
      {
        "question": "Can an E and M visit be billed with TMS",
        "answer": "Sometimes. It needs separately identifiable work in the note, and many payers limit how many E and M visits they pay during one course."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "7 min read",
    "words": 1372,
    "author": "RevMedix Solutions billing team",
    "body": "A patient is halfway through TMS when the payer says the authorization has ended. Here is how to bill 90867, 90868 and 90869 and protect the whole course."
  },
  {
    "slug": "spravato",
    "category": "SPRAVATO billing",
    "title": "SPRAVATO program revenue from induction to maintenance and how to protect cash flow",
    "metaTitle": "SPRAVATO Program Revenue Cycle Induction to Maintenance | RevMedix",
    "metaDescription": "You buy the drug, hold the chair for two hours and wait to be paid. See how the SPRAVATO schedule shapes authorizations, claims and cash flow.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "You pay for the drug, hold a chair for two hours and wait to be paid. See how the treatment schedule shapes authorizations, claims and cash flow.",
    "highlights": [
      "Build the authorization request from the treatment schedule",
      "Match the site of service on the claim to the authorization",
      "Watch cash tied up in the drug every week"
    ],
    "cover": {
      "src": img_spravato_program_cover,
      "alt": "SPRAVATO program revenue cycle from induction to maintenance",
      "width": 1200,
      "height": 630
    },
    "related": [
      "spravato-billing-2026-denials-guide",
      "tms"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Running a SPRAVATO program means paying for an expensive drug up front, committing a treatment chair for two hours, and then waiting to learn whether the payer agrees. When one step goes wrong the cost shows up right away in your cash flow, not months later."
      },
      {
        "type": "p",
        "text": "This guide shows how the treatment schedule should shape your authorizations, your claims and your cash flow, so a growing program does not become a growing risk."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound like your program",
        "items": [
          "Cash leaves the practice for the drug long before payment comes in.",
          "The approved number of sessions ran out before the induction phase was over.",
          "Chairs and staff are fully booked, so one denied claim feels like a lost slot.",
          "Nobody owns the calendar that links the schedule, the authorization and the claim.",
          "Facility claims and professional claims do not match each other."
        ]
      },
      {
        "type": "h2",
        "text": "The treatment schedule drives everything"
      },
      {
        "type": "p",
        "text": "For treatment resistant depression the prescribing information sets a schedule in phases. Induction runs for weeks 1 to 4 with sessions twice a week. Weeks 5 to 8 move to once a week. From week 9 onward sessions are either every 2 weeks or once a week, depending on what keeps the patient well. Doses are 56 mg or 84 mg."
      },
      {
        "type": "image",
        "src": img_spravato_timeline,
        "alt": "Timeline of SPRAVATO treatment phases from induction to ongoing maintenance",
        "caption": "The schedule decides how many sessions a payer must authorize.",
        "width": 1200,
        "height": 420
      },
      {
        "type": "table",
        "headers": [
          "Phase",
          "Weeks",
          "How often",
          "Sessions in the phase"
        ],
        "rows": [
          [
            "Induction",
            "1 to 4",
            "Twice a week",
            "8 sessions"
          ],
          [
            "Early maintenance",
            "5 to 8",
            "Once a week",
            "4 sessions"
          ],
          [
            "Ongoing maintenance",
            "9 and after",
            "Every 2 weeks or once a week",
            "2 to 4 sessions in each 4 week period"
          ]
        ]
      },
      {
        "type": "p",
        "text": "That puts about 12 sessions in the first 8 weeks. A patient treated for depression with acute suicidal ideation follows a shorter plan, 84 mg twice a week for 4 weeks together with an oral antidepressant, which is 8 sessions."
      },
      {
        "type": "h2",
        "text": "Turn the schedule into an authorization plan"
      },
      {
        "type": "p",
        "text": "Payers authorize by session count and date range, so the request should be built from the schedule and not from habit."
      },
      {
        "type": "ul",
        "items": [
          "Ask for enough sessions to cover the full induction phase and the early maintenance weeks.",
          "Record the approved dose, the code and the number of sessions on the account.",
          "Set an alert for the day four sessions remain so renewal starts early.",
          "Document response at the end of induction, because payers look for evidence of benefit before they approve maintenance.",
          "Plan for a possible gap in approval and keep the patient informed."
        ]
      },
      {
        "type": "h2",
        "text": "Protect cash flow when you buy and bill"
      },
      {
        "type": "p",
        "text": "When the clinic buys the drug, every session is a cash outlay. A denied or delayed claim means the money is tied up and the medication is already gone."
      },
      {
        "type": "ul",
        "items": [
          "Verify benefits and authorization before the drug is ordered for a patient.",
          "Do not schedule beyond the approved sessions without a plan.",
          "Submit claims within a day or two of the session.",
          "Track the days from session to payment for every payer.",
          "Work denials in the same week they arrive.",
          "Keep a simple weekly view of money spent on the drug and money received from payers."
        ]
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Missed sessions change the calendar",
        "text": "The prescribing information says a patient who misses sessions without worsening symptoms continues the current schedule. Your authorization and billing calendar should allow for rescheduled sessions so a delay does not push claims outside the approved dates."
      },
      {
        "type": "h2",
        "text": "Facility claims and professional claims"
      },
      {
        "type": "p",
        "text": "Where the service is delivered decides how it is billed. A hospital based program and a private office use different claim forms and different place of service codes. A mismatch between the place of service on the claim and the site named in the authorization is a quiet cause of denial. Confirm the site of service, the billing entity and the rendering provider on the authorization and keep them identical on every claim."
      },
      {
        "type": "h2",
        "text": "Chair time is revenue"
      },
      {
        "type": "p",
        "text": "Each session needs monitoring for at least two hours on top of administration, so a treatment chair can deliver only a limited number of sessions in a day. A denied claim is lost revenue and it is also a lost slot that could have served another patient."
      },
      {
        "type": "ul",
        "items": [
          "Schedule patients so every slot is used.",
          "Send reminders and set a clear missed visit policy.",
          "Confirm authorization status before the patient arrives, not after."
        ]
      },
      {
        "type": "h2",
        "text": "A monthly review that keeps the program healthy"
      },
      {
        "type": "ul",
        "items": [
          "Sessions delivered versus sessions authorized for each patient",
          "Authorizations that expire within the next 30 days",
          "First pass acceptance rate for SPRAVATO claims",
          "Denials by payer and by reason",
          "Money tied up in drug purchases that are not yet paid",
          "Payments below the expected rate"
        ]
      },
      {
        "type": "h2",
        "text": "A worked example of the first month"
      },
      {
        "type": "p",
        "text": "Consider an illustrative patient who starts treatment in week 1. The team verifies benefits and requests authorization for the induction phase and the early maintenance weeks, which is 12 sessions. The patient is enrolled in the REMS before the first dose. Sessions are booked twice a week for four weeks so that the schedule and the authorization match."
      },
      {
        "type": "ul",
        "items": [
          "Before session 1 the benefits, the authorization and the REMS enrollment are confirmed.",
          "At session 4 the team checks sessions used against sessions approved.",
          "At session 8 the induction phase ends, response is documented and authorization for maintenance is requested.",
          "At session 10 the team confirms the renewal is approved before the next dose is ordered."
        ]
      },
      {
        "type": "h2",
        "text": "Documentation that links each session to the claim"
      },
      {
        "type": "checklist",
        "title": "Each session record should show",
        "items": [
          "The date and the dose given",
          "The start time of administration and the end time of monitoring",
          "Blood pressure and pulse oximetry readings",
          "The provider who observed the session",
          "The authorization number on the account",
          "Completion of the Patient Monitoring Form"
        ]
      },
      {
        "type": "h2",
        "text": "Questions to ask each payer before you start"
      },
      {
        "type": "ul",
        "items": [
          "Is the drug billed through the medical benefit or the pharmacy benefit",
          "Which codes does the payer expect for the drug and for the observation",
          "How many sessions are approved at one time and for how long",
          "What evidence of response is needed to approve maintenance",
          "Which site of service and billing entity must appear on the claim"
        ]
      },
      {
        "type": "h2",
        "text": "Who owns what"
      },
      {
        "type": "ul",
        "items": [
          "An authorization coordinator who requests and tracks approvals",
          "A REMS coordinator who manages enrollment and forms",
          "A scheduler who books sessions inside approved dates",
          "A biller who checks every claim against the authorization and the chart"
        ]
      },
      {
        "type": "p",
        "text": "RevMedix works with SPRAVATO programs every day. We connect the schedule, the authorization and the claim so nothing falls between them. A free billing audit will show where your program is exposed."
      }
    ],
    "faq": [
      {
        "question": "How many sessions are in the first 8 weeks of SPRAVATO treatment",
        "answer": "The schedule for treatment resistant depression is twice a week for weeks 1 to 4 and once a week for weeks 5 to 8, which is 12 sessions."
      },
      {
        "question": "How long does a SPRAVATO session last",
        "answer": "After administration the patient is monitored for at least two hours under the REMS. Plan chair time for check in, administration, the full monitoring period and discharge."
      },
      {
        "question": "Do I need a new authorization for maintenance",
        "answer": "Often yes. Many payers approve induction and early maintenance first and ask for proof of benefit before approving more sessions."
      },
      {
        "question": "Does the billing code depend on the payer",
        "answer": "Yes. Medicare and Medicare Advantage use bundled G codes while many commercial plans use J0013 per milligram. Read our SPRAVATO billing guide for 2026 for the full code map."
      },
      {
        "question": "What happens if a patient misses a session",
        "answer": "If symptoms are not getting worse the patient continues the current schedule. Your calendar should allow for the rescheduled session inside the approved dates."
      },
      {
        "question": "Which team member should own SPRAVATO authorizations",
        "answer": "Assign one named person to request and track approvals and to alert the team when sessions are running low. Shared ownership usually means nobody owns it."
      },
      {
        "question": "Why does the site of service matter",
        "answer": "A mismatch between the site on the claim and the site in the authorization can lead to a denial, so keep them identical."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Dosing and monitoring follow the prescribing information and the SPRAVATO REMS, and payer rules change often.",
    "readTime": "7 min read",
    "words": 1314,
    "author": "RevMedix Solutions billing team",
    "body": "You pay for the drug, hold a chair for two hours and wait to be paid. See how the treatment schedule shapes authorizations, claims and cash flow."
  },
  {
    "slug": "why-behavioral-health-claims-get-denied",
    "category": "Billing insights",
    "title": "Why behavioral health claims get denied and how to fix the seven most common causes",
    "metaTitle": "Why Behavioral Health Claims Get Denied and How to Fix Them | RevMedix",
    "metaDescription": "Seven causes explain most behavioral health claim denials. Learn to read denial codes and fix each cause before the next claim goes out.",
    "date": "December 11, 2026",
    "isoDate": "2026-12-11",
    "summary": "Every practice has the same quiet drain. Learn to read denial codes, find the root cause and fix the seven reasons most behavioral health claims are denied.",
    "highlights": [
      "Read the denial reason code before you do anything else",
      "Fix the root cause so the same denial does not return",
      "Verify coverage and authorizations before treatment starts"
    ],
    "cover": {
      "src": img_denials_cover,
      "alt": "Why behavioral health claims get denied and how to fix the seven most common causes",
      "width": 1200,
      "height": 630
    },
    "related": [
      "preventing-claim-denials",
      "eligibility-verification-first-step"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Every practice has the same quiet drain. Claims go out, remittances come back and a share of them say denied. Staff spend hours reading reason codes, calling payers and resubmitting. Some denials are never worked at all and become write offs. A denied claim is not just a delay. It is rework, lost time and, if nobody follows up, revenue you earned and never collected."
      },
      {
        "type": "p",
        "text": "The good news is that most denials come from a short list of repeat causes, and each one can be prevented with a simple process. This guide helps you read the codes, find the cause and fix it."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "Denials are worked in a hurry and the same ones come back next month.",
          "Nobody is sure which denials are worth an appeal.",
          "Staff spend more time on payer phone lines than on fixing the process.",
          "Write offs keep growing and nobody can explain why.",
          "Providers hear about denied claims only when cash is tight."
        ]
      },
      {
        "type": "h2",
        "text": "Start with the denial reason code"
      },
      {
        "type": "p",
        "text": "Every denial carries a claim adjustment reason code on the remittance. Learning the common ones turns a pile of denials into a short list of root causes. Payers also add their own remark codes, so read both."
      },
      {
        "type": "table",
        "headers": [
          "Reason code",
          "Plain meaning",
          "Usual root cause"
        ],
        "rows": [
          [
            "4",
            "The procedure code does not match the modifier",
            "Coding or modifier error"
          ],
          [
            "11",
            "The diagnosis does not match the procedure",
            "Wrong diagnosis pointer or code"
          ],
          [
            "16",
            "The claim is missing required information",
            "Missing or invalid data on the claim"
          ],
          [
            "18",
            "Duplicate claim or service",
            "Resubmitted without checking claim status"
          ],
          [
            "27",
            "Coverage had ended on the date of service",
            "Eligibility not checked for that date"
          ],
          [
            "29",
            "The filing time limit has passed",
            "Late submission or late appeal"
          ],
          [
            "50",
            "Not medically necessary",
            "Documentation does not support the service"
          ],
          [
            "197",
            "Authorization or notification is missing",
            "No authorization, or the wrong one"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Seven causes that explain most denials"
      },
      {
        "type": "h3",
        "text": "1. Coverage was not verified"
      },
      {
        "type": "p",
        "text": "An inactive policy, a plan change or a separate behavioral health benefit can deny a correctly coded claim. This shows up as code 27 or a message that the patient is not eligible. The fix is to verify active coverage, plan type and behavioral health benefits before the first visit and again at the start of each treatment series."
      },
      {
        "type": "h3",
        "text": "2. Authorization was missing or expired"
      },
      {
        "type": "p",
        "text": "Services such as TMS, SPRAVATO and higher levels of care commonly need authorization, and rules differ by payer and plan. Sessions after the end date or beyond the approved count are denied even when the patient qualified. This appears as code 197. The fix is to track every authorization with its dates and approved visits and to renew before it runs out."
      },
      {
        "type": "h3",
        "text": "3. Patient or insurance details do not match"
      },
      {
        "type": "p",
        "text": "A misspelled name, a wrong date of birth or an old member identifier is enough for a rejection. The fix is to check the insurance card and the demographics at every visit and correct records right away."
      },
      {
        "type": "h3",
        "text": "4. Coding errors and missing modifiers"
      },
      {
        "type": "p",
        "text": "Time based psychotherapy codes, add on codes and modifiers must match the documentation and the rules of the payer. Mismatches appear as codes 4 and 11. The fix is to review coding against the note before submission and to keep your team current on payer rules."
      },
      {
        "type": "h3",
        "text": "5. Medical necessity is not supported"
      },
      {
        "type": "p",
        "text": "Claims can be denied when the diagnosis or the notes do not support the service billed. This is code 50. The fix is documentation that clearly supports the diagnosis, the treatment and the frequency, with scores or measures where payers expect them."
      },
      {
        "type": "h3",
        "text": "6. Timely filing was missed"
      },
      {
        "type": "p",
        "text": "Every payer sets a deadline for claims and for appeals, and those deadlines are different. This is code 29 and it is the hardest denial to reverse. The fix is to submit claims promptly, review unpaid claims every week and keep a calendar of payer deadlines."
      },
      {
        "type": "h3",
        "text": "7. Denials are never worked"
      },
      {
        "type": "p",
        "text": "Many denials are fixable, but only when someone follows up. The fix is to log every denial with its reason, correct and resubmit or appeal quickly, and look for patterns by payer so the same denial does not repeat."
      },
      {
        "type": "h2",
        "text": "How to work a denial the right way"
      },
      {
        "type": "ol",
        "items": [
          "Read the reason code and the remark code before anything else.",
          "Decide whether the claim needs a correction, a resubmission or an appeal.",
          "Fix the data or gather the records that answer the reason given.",
          "Send the correction or appeal before the deadline and note the date.",
          "Follow up until the claim is paid or the appeal is closed.",
          "Record the root cause so you can prevent it next time."
        ]
      },
      {
        "type": "h2",
        "text": "Keep a denial log"
      },
      {
        "type": "p",
        "text": "A simple log is the most useful tool in denial management. Every denial gets one line with these fields."
      },
      {
        "type": "ul",
        "items": [
          "Date of service and date of denial",
          "Payer and plan",
          "Reason code and remark code",
          "Root cause in plain words",
          "Amount at risk",
          "Owner and current status"
        ]
      },
      {
        "type": "p",
        "text": "After a month, sort the log by root cause. The top two or three causes are where your process needs repair."
      },
      {
        "type": "h2",
        "text": "What good looks like"
      },
      {
        "type": "ul",
        "items": [
          "A first pass acceptance rate that rises each quarter",
          "A denial rate that falls for each payer",
          "Most denials worked within a week",
          "Very few claims written off for timely filing",
          "Providers who see a short monthly denial report"
        ]
      },
      {
        "type": "h2",
        "text": "Decide what to do with each denial"
      },
      {
        "type": "table",
        "headers": [
          "Type of denial",
          "Best response"
        ],
        "rows": [
          [
            "A fixable data error",
            "Correct the claim and resubmit it right away"
          ],
          [
            "Missing authorization",
            "Ask whether retroactive authorization is allowed and appeal with records if it is"
          ],
          [
            "Medical necessity",
            "Appeal with the evaluation, notes, measures and treatment history"
          ],
          [
            "Timely filing",
            "Appeal only with proof such as a clearinghouse acceptance report"
          ],
          [
            "Duplicate claim",
            "Check the claim status first and wait for the first claim to finish"
          ],
          [
            "Coverage ended or other insurance",
            "Update the insurance information and bill the correct payer"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Keep proof of timely filing"
      },
      {
        "type": "p",
        "text": "A payer can deny a claim for late filing even when you sent it on time. Proof wins these cases. Save the clearinghouse acceptance report, the payer acceptance report and the date each corrected claim was sent. Keep them in the account so anyone can find them quickly."
      },
      {
        "type": "h2",
        "text": "What denials really cost"
      },
      {
        "type": "ul",
        "items": [
          "Staff time to read, correct, resubmit and follow up",
          "Delayed cash that you cannot use for payroll or supplies",
          "Write offs when the deadline passes or nobody follows up",
          "Lost trust when patients receive confusing bills"
        ]
      },
      {
        "type": "h2",
        "text": "Share denial data with providers"
      },
      {
        "type": "p",
        "text": "Providers often hear about billing problems only when cash is tight. A short monthly summary that shows denials by reason and by cause helps them see how documentation and scheduling choices affect payment. Keep it simple, with the top three causes and one action for each."
      },
      {
        "type": "p",
        "text": "If you would like an outside review of where your claims are getting stuck, RevMedix offers a free billing audit. We look at your denials and underpayments and show you what is fixable."
      }
    ],
    "faq": [
      {
        "question": "What is the most common reason behavioral health claims are denied",
        "answer": "Missing or expired authorization and unverified coverage are among the most common, and both are preventable with checks before treatment starts."
      },
      {
        "question": "What does denial code 197 mean",
        "answer": "It means authorization, precertification or notification is missing. Check whether authorization was needed, whether it covered that date and whether it matched the service billed."
      },
      {
        "question": "Should every denial be appealed",
        "answer": "No. Correct simple errors and resubmit. Appeal when the service was necessary and well documented. Always check the deadline first."
      },
      {
        "question": "How long do I have to appeal a denial",
        "answer": "It depends on the payer and the plan, and the window can be short. Write down the deadline the day the denial arrives."
      },
      {
        "question": "How can I reduce denials quickly",
        "answer": "Verify coverage before the visit, track authorizations, review claims before submission and keep a denial log so you can fix root causes."
      },
      {
        "question": "How do I prove a claim was filed on time",
        "answer": "Keep the clearinghouse acceptance report and the payer acceptance report. Those records show the date the claim was received."
      },
      {
        "question": "What is the first step after a denial",
        "answer": "Read the reason code and the remark code, then decide whether the claim needs a correction, a resubmission or an appeal."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "7 min read",
    "words": 1355,
    "author": "RevMedix Solutions billing team",
    "body": "Every practice has the same quiet drain. Learn to read denial codes, find the root cause and fix the seven reasons most behavioral health claims are denied."
  },
  {
    "slug": "preventing-claim-denials",
    "category": "Billing insights",
    "title": "How to build a denial prevention system for your behavioral health practice",
    "metaTitle": "Denial Prevention System for Behavioral Health Practices | RevMedix",
    "metaDescription": "You cannot appeal your way out of a denial problem. Build checks at five points in the life of a claim and stop denials before they happen.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "You cannot appeal your way out of a denial problem. Build simple checks at five points in the life of a claim and stop denials before they happen.",
    "highlights": [
      "Add one check at each of five stages of the claim",
      "Give every stage a named owner",
      "Hold a short weekly denial review and fix the process"
    ],
    "cover": {
      "src": img_prevention_cover,
      "alt": "A denial prevention system for behavioral health practices",
      "width": 1200,
      "height": 630
    },
    "related": [
      "why-behavioral-health-claims-get-denied",
      "clean-claims-before-submission"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Appeals are slow, some are never filed and every one of them costs staff time. Practices with the healthiest cash flow do not win more appeals. They prevent more denials. The difference is a system with a check at each stage of the life of a claim and a person who owns each check."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound like your office",
        "items": [
          "The same denial returns month after month.",
          "Staff are always catching up and never getting ahead.",
          "Everyone assumes someone else checked the authorization.",
          "The practice only talks about denials when cash is tight.",
          "Appeals backlog grows faster than it is cleared."
        ]
      },
      {
        "type": "h2",
        "text": "Five stages and one check for each"
      },
      {
        "type": "image",
        "src": img_prevention_stages,
        "alt": "Five stages of a claim where denials can be prevented",
        "caption": "Prevention works best when each stage has an owner and a check.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "h3",
        "text": "1. Intake"
      },
      {
        "type": "ul",
        "items": [
          "Collect a clear copy of the front and back of the insurance card.",
          "Confirm demographics exactly as the payer holds them.",
          "Capture secondary insurance and who is the subscriber.",
          "Record the referral source and any referral requirement."
        ]
      },
      {
        "type": "h3",
        "text": "2. Authorization"
      },
      {
        "type": "ul",
        "items": [
          "Verify coverage and behavioral health benefits for the date of service.",
          "Check whether the service needs authorization for this plan.",
          "Record the authorization number, dates and approved units on the account.",
          "Set an alert for renewal well before the end date."
        ]
      },
      {
        "type": "h3",
        "text": "3. Documentation and coding"
      },
      {
        "type": "ul",
        "items": [
          "Make sure the note shows the time, the service and the medical reason.",
          "Match the code and any modifier to what is documented.",
          "Point each service to the right diagnosis.",
          "Hold claims with unsigned or incomplete notes."
        ]
      },
      {
        "type": "h3",
        "text": "4. Submission"
      },
      {
        "type": "ul",
        "items": [
          "Run every claim through a scrub for missing or invalid data.",
          "Fix clearinghouse rejections the same day.",
          "Submit within the filing limit with room to spare.",
          "Never send a claim that you know is missing something."
        ]
      },
      {
        "type": "h3",
        "text": "5. Follow up"
      },
      {
        "type": "ul",
        "items": [
          "Review unpaid claims every week.",
          "Work each denial and record the root cause.",
          "Compare payments to expected rates to catch underpayments.",
          "Send appeals before the deadline."
        ]
      },
      {
        "type": "h2",
        "text": "Give each stage an owner"
      },
      {
        "type": "table",
        "headers": [
          "Stage",
          "Owner",
          "The check that matters most"
        ],
        "rows": [
          [
            "Intake",
            "Front desk lead",
            "Insurance data matches the card and the payer record"
          ],
          [
            "Authorization",
            "Authorization specialist",
            "Dates and units cover every planned session"
          ],
          [
            "Documentation and coding",
            "Provider and coder",
            "Code and modifier match the note"
          ],
          [
            "Submission",
            "Billing lead",
            "Claim passes the scrub with no errors"
          ],
          [
            "Follow up",
            "Denials specialist",
            "Every denial worked and logged within a week"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Hold a short weekly denial review"
      },
      {
        "type": "ol",
        "items": [
          "Pull the denials from the past week.",
          "Group them by root cause and by payer.",
          "Pick the top cause and decide the fix for the process.",
          "Assign an owner and a date.",
          "Check last week fix and see whether it worked."
        ]
      },
      {
        "type": "p",
        "text": "If three denials in a month share a cause such as a missing authorization on a new plan, the answer is a new front desk rule and not three appeals. Fixing the process removes the whole group."
      },
      {
        "type": "h2",
        "text": "Measure whether prevention is working"
      },
      {
        "type": "ul",
        "items": [
          "First pass acceptance rate",
          "Denial rate by stage where the problem began",
          "Average days from denial to resolution",
          "Dollars at risk in open denials",
          "Write offs caused by missed deadlines"
        ]
      },
      {
        "type": "h2",
        "text": "A worked example of prevention in action"
      },
      {
        "type": "p",
        "text": "Here is an illustration. A group practice sees a run of denials every month for missing authorization on one commercial plan. Each one is appealed, and a few are paid, but the pattern continues. When the billing lead traces the cause, she finds that the front desk did not know this plan requires authorization for intensive outpatient care. Nobody had written the rule down."
      },
      {
        "type": "p",
        "text": "The fix is not another appeal. The practice adds that plan to a payer rule sheet, adds a hard stop to scheduling that asks for an authorization number, and trains the front desk in a ten minute meeting. The denials for that cause stop. One process change removed the entire group."
      },
      {
        "type": "h2",
        "text": "Build a payer rule sheet"
      },
      {
        "type": "p",
        "text": "Most denials from a payer repeat because the rules of that payer are not written anywhere your staff can see them. A rule sheet is a one page summary for each payer you bill. Keep it simple and update it whenever you learn something new."
      },
      {
        "type": "table",
        "headers": [
          "Item",
          "What to record"
        ],
        "rows": [
          [
            "Authorization",
            "Which services need it, how to request it and how long approval lasts"
          ],
          [
            "Filing limit",
            "Days allowed to submit a claim and to file an appeal"
          ],
          [
            "Claim submission",
            "Payer identifier, clearinghouse and any special requirements"
          ],
          [
            "Telehealth",
            "Place of service, modifiers and covered services"
          ],
          [
            "Behavioral health vendor",
            "Whether a separate vendor manages mental health and how to reach them"
          ],
          [
            "Provider contact",
            "Name and number of the provider relations representative"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Where to start if you have little time"
      },
      {
        "type": "ol",
        "items": [
          "Pull the denials from the last 90 days and group them by reason.",
          "Pick the one reason that costs the most money.",
          "Find the stage where that denial began and write one rule to prevent it.",
          "Train the person who owns that stage and add a simple check.",
          "Look at the results after one month and repeat with the next reason."
        ]
      },
      {
        "type": "h3",
        "text": "What providers can do"
      },
      {
        "type": "ul",
        "items": [
          "Write notes the same day with the time, the service and the medical reason.",
          "Sign notes promptly so claims are not held.",
          "Tell the billing lead when a patient changes plans or treatment plans.",
          "Ask for a monthly summary of denials that came from documentation."
        ]
      },
      {
        "type": "p",
        "text": "RevMedix builds and runs this kind of system for behavioral health practices, from eligibility to denial follow up. A free billing audit will show which stage in your process needs attention first."
      }
    ],
    "faq": [
      {
        "question": "What is the best way to reduce claim denials",
        "answer": "Add a check at intake, authorization, documentation, submission and follow up, and assign each check to a person who owns it."
      },
      {
        "question": "How often should we review denials",
        "answer": "Every week. A short regular review finds patterns while there is still time to appeal and fix the cause."
      },
      {
        "question": "Who should own denial prevention",
        "answer": "Prevention belongs to every stage, but one person such as a billing lead should own the system and the weekly review."
      },
      {
        "question": "What is a good first pass acceptance goal",
        "answer": "Aim to improve every quarter. The right target depends on your payer mix, so measure your starting point first."
      },
      {
        "question": "What is the first thing to do about repeated denials",
        "answer": "Group the denials of the last 90 days by reason, pick the costliest cause and write one rule to prevent it at the stage where it began."
      },
      {
        "question": "What is a payer rule sheet",
        "answer": "It is a one page summary of how a payer handles authorization, filing limits, claim submission and telehealth, kept where staff can use it every day."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "5 min read",
    "words": 1080,
    "author": "RevMedix Solutions billing team",
    "body": "You cannot appeal your way out of a denial problem. Build simple checks at five points in the life of a claim and stop denials before they happen."
  },
  {
    "slug": "therapy",
    "category": "Outpatient therapy and psychiatry",
    "title": "Outpatient therapy and psychiatry billing and the time rules that decide your payment",
    "metaTitle": "Psychotherapy Billing 90832 90834 90837 Time Rules and Telehealth | RevMedix",
    "metaDescription": "One minute can change what a therapy session pays. Learn the time rules for 90832, 90834 and 90837, add on codes with E and M, and telehealth billing.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "One minute can change what a therapy session pays. Learn the psychotherapy time rules, add on codes for psychiatry and telehealth billing basics.",
    "highlights": [
      "Choose the code from documented minutes of psychotherapy",
      "Use add on codes when psychotherapy follows an E and M visit",
      "Document start and stop times for every session"
    ],
    "cover": {
      "src": img_therapy_cover,
      "alt": "Outpatient therapy and psychiatry billing time rules",
      "width": 1200,
      "height": 630
    },
    "related": [
      "eligibility-verification-first-step",
      "clean-claims-before-submission"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "A therapist finishes a 50 minute session and bills the longest code because it felt like an hour. A psychiatrist adds therapy to a medication visit and bills it the old way. Months later the payer reviews the claims and asks for money back. Outpatient behavioral health runs on time based codes, and small mistakes repeat across hundreds of sessions."
      },
      {
        "type": "p",
        "text": "This guide explains the time rules, the add on codes for psychiatric visits, the basics of telehealth billing and the documentation habits that protect your payments."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "You are not sure whether a 50 minute session is 90834 or 90837.",
          "A medication visit with therapy was billed with the wrong combination of codes.",
          "Telehealth claims are denied for place of service or modifier problems.",
          "Patients reach their session limit and nobody noticed in advance.",
          "Notes say session with no time written anywhere."
        ]
      },
      {
        "type": "h2",
        "text": "Psychotherapy is billed by time"
      },
      {
        "type": "p",
        "text": "The standard individual psychotherapy codes depend on the minutes of psychotherapy actually delivered. Time spent on other work such as scheduling or paperwork does not count."
      },
      {
        "type": "image",
        "src": img_therapy_time_bands,
        "alt": "Time bands for the psychotherapy codes 90832 90834 and 90837",
        "caption": "Choose the code that matches the documented minutes of psychotherapy.",
        "width": 1200,
        "height": 420
      },
      {
        "type": "table",
        "headers": [
          "Code",
          "Psychotherapy time",
          "Typical description"
        ],
        "rows": [
          [
            "90832",
            "16 to 37 minutes",
            "About 30 minutes"
          ],
          [
            "90834",
            "38 to 52 minutes",
            "About 45 minutes"
          ],
          [
            "90837",
            "53 minutes or more",
            "About 60 minutes"
          ]
        ]
      },
      {
        "type": "p",
        "text": "A session under 16 minutes is not billed as psychotherapy. A 50 minute session sits inside the 38 to 52 minute range, so it is 90834 and not 90837. The threshold for 90837 is 53 minutes, not 60 and not about an hour."
      },
      {
        "type": "h2",
        "text": "Psychiatry visits with therapy"
      },
      {
        "type": "p",
        "text": "When the same clinician provides a medication visit and psychotherapy on the same day, the visit is billed as an evaluation and management service plus a psychotherapy add on code. The add on codes use the same time bands as the standalone codes."
      },
      {
        "type": "table",
        "headers": [
          "Add on code",
          "Psychotherapy time",
          "Billed with"
        ],
        "rows": [
          [
            "90833",
            "16 to 37 minutes",
            "An E and M visit"
          ],
          [
            "90836",
            "38 to 52 minutes",
            "An E and M visit"
          ],
          [
            "90838",
            "53 minutes or more",
            "An E and M visit"
          ]
        ]
      },
      {
        "type": "ul",
        "items": [
          "Choose the E and M level from medical decision making only. CPT does not allow time to select the E and M level when a psychotherapy add on is reported.",
          "Never count the same minutes toward both the E and M service and the psychotherapy.",
          "Do not bill a standalone psychotherapy code next to an E and M visit by the same clinician.",
          "Interactive complexity is a separate add on that applies only when specific communication factors are present and documented."
        ]
      },
      {
        "type": "h2",
        "text": "Telehealth billing basics"
      },
      {
        "type": "p",
        "text": "There is no separate telehealth psychotherapy code. You bill the same code you would use in person and the claim shows that the visit was virtual."
      },
      {
        "type": "ul",
        "items": [
          "Place of service 10 is used when the patient is at home and place of service 02 for other locations.",
          "Modifier 95 marks a live audio and video visit and modifier 93 marks a live audio only visit when the payer asks for one.",
          "Rules differ by payer and change often, so keep a current telehealth guide for each plan you bill."
        ]
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Check telehealth rules every quarter",
        "text": "Telehealth coverage and billing rules for behavioral health have changed several times in recent years. Confirm place of service, modifier and any location requirements with each payer rather than relying on last year rules."
      },
      {
        "type": "h2",
        "text": "Documentation that protects every session"
      },
      {
        "type": "checklist",
        "title": "What every therapy note should show",
        "items": [
          "The date of service and the start and stop times of psychotherapy",
          "The type of service and who attended",
          "The diagnosis being treated",
          "What was addressed and how the patient responded",
          "The plan for the next visit",
          "The signature and credentials of the clinician"
        ]
      },
      {
        "type": "h2",
        "text": "Eligibility and session limits"
      },
      {
        "type": "p",
        "text": "Many plans cap the number of sessions or require authorization after a set number. Checking benefits at the start and tracking visits used lets you warn patients before the limit arrives instead of dealing with a denial afterward."
      },
      {
        "type": "h2",
        "text": "Patient statements that protect the relationship"
      },
      {
        "type": "p",
        "text": "Patients in therapy are sensitive to billing surprises. Send clear statements that show what the plan paid and what is owed, explain the plan in plain words at intake and offer a simple way to ask questions. Clear billing protects the therapeutic relationship and speeds collections."
      },
      {
        "type": "h2",
        "text": "Appeals and parity"
      },
      {
        "type": "p",
        "text": "Federal parity law requires plans to treat mental health benefits no more restrictively than medical benefits. When a pattern of denials looks stricter than a plan applies to medical care, a well documented appeal that points to the parity rules can help. Keep records of each denial and each response."
      },
      {
        "type": "h2",
        "text": "Other codes your practice may use"
      },
      {
        "type": "table",
        "headers": [
          "Code",
          "Service",
          "Note"
        ],
        "rows": [
          [
            "90791",
            "Psychiatric diagnostic evaluation without medical services",
            "For clinicians who do not provide medical services"
          ],
          [
            "90792",
            "Psychiatric diagnostic evaluation with medical services",
            "For prescribers who also assess medical needs"
          ],
          [
            "90846 and 90847",
            "Family psychotherapy without the patient and with the patient",
            "Document who attended and the focus of the session"
          ],
          [
            "90853",
            "Group psychotherapy",
            "Document the group topic and the attendance of each patient"
          ],
          [
            "90839 and 90840",
            "Psychotherapy for crisis, first 60 minutes and each additional 30 minutes",
            "Use only for true crisis work and document it carefully"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Common therapy billing mistakes"
      },
      {
        "type": "table",
        "headers": [
          "Mistake",
          "What happens",
          "The fix"
        ],
        "rows": [
          [
            "Billing by the appointment length instead of the minutes of psychotherapy",
            "Codes are overstated and claims fail an audit",
            "Record start and stop times of psychotherapy in every note"
          ],
          [
            "Billing a standalone code next to an E and M visit",
            "The claim is denied or paid incorrectly",
            "Use the add on codes with an E and M visit"
          ],
          [
            "Missing the session limit",
            "Claims are denied late in treatment",
            "Track visits used against the plan limit"
          ],
          [
            "Wrong place of service for telehealth",
            "Claims are denied or paid at the wrong rate",
            "Follow the rule of each payer for place of service and modifiers"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Cancellations and no shows"
      },
      {
        "type": "p",
        "text": "Plans generally do not pay for visits that did not happen. A clear written policy that patients receive at intake lets you charge a fee for late cancellations and no shows when the policy allows it. Explain the policy in plain words and apply it fairly."
      },
      {
        "type": "h2",
        "text": "Tips for group practices"
      },
      {
        "type": "ul",
        "items": [
          "Credential every clinician with every payer you bill and track effective dates.",
          "Learn how each payer treats supervised clinicians and billing under a supervisor.",
          "Review time and code patterns by clinician every month to spot errors early.",
          "Give clinicians a simple monthly report that shows denials from documentation."
        ]
      },
      {
        "type": "p",
        "text": "RevMedix handles eligibility, claims, denials and patient billing for outpatient therapy and psychiatry practices so clinicians can focus on patients. A free billing audit will show where time based coding or authorization gaps are costing you money."
      }
    ],
    "faq": [
      {
        "question": "Can I bill 90837 for a 50 minute session",
        "answer": "No. A 50 minute session falls in the 38 to 52 minute range, which is 90834. The code 90837 starts at 53 minutes."
      },
      {
        "question": "What is the difference between 90834 and 90837",
        "answer": "Time. 90834 covers 38 to 52 minutes of psychotherapy and 90837 covers 53 minutes or more."
      },
      {
        "question": "How do I bill therapy and medication management in one visit",
        "answer": "Bill the E and M visit and add 90833, 90836 or 90838 for the psychotherapy time. The psychotherapy minutes cannot also count toward the E and M service."
      },
      {
        "question": "Is there a special code for telehealth therapy",
        "answer": "No. Use the same psychotherapy code and show the telehealth place of service and any modifier your payer requires."
      },
      {
        "question": "Which place of service do I use for telehealth",
        "answer": "Many payers use 10 when the patient is at home and 02 for other locations. Confirm the rule for each payer."
      },
      {
        "question": "What is the difference between 90791 and 90792",
        "answer": "Both are diagnostic evaluations. 90792 includes medical services and is used by prescribers, while 90791 does not include medical services."
      },
      {
        "question": "Can I bill for a missed appointment",
        "answer": "Insurance generally does not pay for visits that did not happen. A written cancellation policy may allow you to charge the patient a fee where the rules permit."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "7 min read",
    "words": 1318,
    "author": "RevMedix Solutions billing team",
    "body": "One minute can change what a therapy session pays. Learn the psychotherapy time rules, add on codes for psychiatry and telehealth billing basics."
  },
  {
    "slug": "substance-abuse",
    "category": "Substance use disorder billing",
    "title": "Substance use disorder billing and how to keep every level of care billable",
    "metaTitle": "Substance Use Disorder Billing Levels of Care and Codes | RevMedix",
    "metaDescription": "SUD programs lose revenue when authorizations lapse or reviews are missed. Learn the levels of care, common codes and the habits that keep days billable.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "Missed reviews and lapsed authorizations turn treatment days into unpaid days. Learn the levels of care, common codes and habits that keep every day billable.",
    "highlights": [
      "Match the claim to the level of care that was authorized",
      "Never miss a concurrent review deadline",
      "Protect substance use records under federal privacy rules"
    ],
    "cover": {
      "src": img_sud_cover,
      "alt": "Substance use disorder billing and levels of care",
      "width": 1200,
      "height": 630
    },
    "related": [
      "eligibility-verification-first-step",
      "why-behavioral-health-claims-get-denied"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "A patient is doing well in your intensive outpatient program. On day twelve the payer says the authorization ended three days ago. Those three days are now unbillable even though care was delivered. In substance use disorder treatment the clinical work and the payer calendar must stay in step, and one missed review can cost days of revenue."
      },
      {
        "type": "p",
        "text": "This guide covers how levels of care shape billing, the common codes, the review process and the habits that keep programs paid."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound like your program",
        "items": [
          "Concurrent reviews are due and clinical staff are stuck in payer portals.",
          "Days of care are denied because the authorization lapsed.",
          "The claim shows one level of care while the authorization shows another.",
          "Drug testing claims are denied for frequency or the wrong code type.",
          "Records are handled in ways that may not meet federal privacy rules."
        ]
      },
      {
        "type": "h2",
        "text": "Levels of care decide the rules"
      },
      {
        "type": "p",
        "text": "Most payers use the ASAM criteria to decide which level of care a patient needs and to approve or deny each stage. The level determines the hours of service, the codes, the authorization process and how often the payer reviews the stay."
      },
      {
        "type": "image",
        "src": img_sud_levels,
        "alt": "Levels of substance use disorder care from outpatient to residential",
        "caption": "Each level of care has its own hours, codes and review schedule.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "table",
        "headers": [
          "Level of care",
          "Common codes",
          "What payers watch"
        ],
        "rows": [
          [
            "Outpatient counseling",
            "H0004 for individual and H0005 for group counseling, with H0001 for assessment",
            "Visit limits and medical necessity"
          ],
          [
            "Intensive outpatient",
            "H0015 for substance use programs or S9480 for psychiatric programs",
            "Hours per week and days per week"
          ],
          [
            "Partial hospitalization",
            "H0035 and in some plans S0201",
            "Daily hours and frequent review"
          ],
          [
            "Residential",
            "H0018 and H0019 and in some plans facility revenue codes",
            "Concurrent review and days approved"
          ],
          [
            "Withdrawal management",
            "H0010 to H0014 depending on the setting",
            "Medical necessity and length of stay"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Many plans pay these services under HCPCS H codes or facility revenue codes set by contract, and some states use their own codes. Always confirm the code set in the contract and in the state Medicaid manual."
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "The code set depends on the payer",
        "text": "A code that works for one commercial plan may be rejected by Medicaid or by a carve out vendor. Build a code and revenue code table for every payer you bill and update it whenever a contract changes."
      },
      {
        "type": "h2",
        "text": "Concurrent review keeps days billable"
      },
      {
        "type": "p",
        "text": "A concurrent review is a payer check during the stay. The payer approves a limited number of days and the program must send clinical updates before those days end. The frequency varies from every few days at higher levels of care to every week or two at intensive outpatient."
      },
      {
        "type": "ul",
        "items": [
          "Keep a calendar that shows every active authorization and its next review date.",
          "Prepare the clinical summary before the due date, not on it.",
          "Record who submitted the update, when, and the reply from the payer.",
          "Treat a missed review as an urgent event and call the payer the same day.",
          "Ask for the reason and the exact end date for every denial of days."
        ]
      },
      {
        "type": "h2",
        "text": "Match the claim to the level of care"
      },
      {
        "type": "p",
        "text": "Level of care mismatches are a quiet source of denial. The authorization may name partial hospitalization while the claim shows intensive outpatient, or hours on the claim may fall below what the payer requires for that level. Step downs from one level to the next need new codes, new authorization references and clear start and end dates."
      },
      {
        "type": "ul",
        "items": [
          "Update billing codes and authorization numbers on the date the patient steps down or steps up.",
          "Never bill overlapping levels of care on the same day.",
          "Document the hours and days that support the level billed."
        ]
      },
      {
        "type": "h2",
        "text": "Drug testing claims"
      },
      {
        "type": "p",
        "text": "Urine drug testing is part of most programs. Presumptive screens are commonly billed with 80305 to 80307. Definitive testing is billed with G0480 to G0483 for Medicare and with 80320 to 80377 for many commercial plans. Payers limit how often definitive testing is covered and expect each test to be ordered for a clear clinical reason."
      },
      {
        "type": "h2",
        "text": "Privacy rules for substance use records"
      },
      {
        "type": "p",
        "text": "Records from many substance use disorder programs are protected by a federal rule known as 42 CFR Part 2, which is stricter than the general health privacy rule in important ways. Billing and release of information must follow the patient consent rules that apply. Build consent checks into billing so claims and records are shared only as the law allows."
      },
      {
        "type": "h2",
        "text": "What to measure every month"
      },
      {
        "type": "ul",
        "items": [
          "Authorizations expiring in the next 7 days",
          "Concurrent reviews completed on time",
          "Days denied for no authorization",
          "Denials by level of care and by payer",
          "Days from discharge to final payment"
        ]
      },
      {
        "type": "h2",
        "text": "A step down example"
      },
      {
        "type": "p",
        "text": "Here is an illustration. A patient finishes a partial hospitalization stay and steps down to intensive outpatient care on a Monday. If the program keeps using the partial hospitalization code and authorization number on Monday, the claim shows a level of care that was no longer delivered. If the program uses the new code but forgets to request a new authorization, the days are unapproved. The fix is a step down checklist that updates the code, the authorization reference and the dates on the day of the change."
      },
      {
        "type": "h2",
        "text": "Documentation by level of care"
      },
      {
        "type": "checklist",
        "title": "What payers usually expect to see",
        "items": [
          "An assessment that supports the level of care and the ASAM dimensions",
          "An individual treatment plan that is updated on a regular schedule",
          "Daily attendance and the hours delivered",
          "Group and individual notes that show content and participation",
          "Physician or prescriber involvement where required",
          "A clear plan for step down and discharge"
        ]
      },
      {
        "type": "h2",
        "text": "Handling denied days"
      },
      {
        "type": "ol",
        "items": [
          "Find the dates denied and the reason given.",
          "Check whether an authorization covered those dates and whether the review was submitted on time.",
          "Ask the payer whether retroactive approval is allowed for the dates.",
          "Submit a clear clinical summary that shows medical necessity for each day.",
          "Appeal inside the deadline and record each contact and reply."
        ]
      },
      {
        "type": "h2",
        "text": "Medicaid and carve out plans"
      },
      {
        "type": "p",
        "text": "Medicaid programs and managed care plans often have their own code sets, their own authorization portals and their own review rules. Some plans hand substance use benefits to a separate vendor. Build a short guide for each one that shows the codes, the review schedule, the portal and the contact for escalation."
      },
      {
        "type": "p",
        "text": "RevMedix pairs utilization review support with claims, denial management and follow up so IOP, PHP and other levels of care stay billable without your clinical team living in payer portals. A free billing audit will show where days are being lost."
      }
    ],
    "faq": [
      {
        "question": "What code is used for substance use intensive outpatient billing",
        "answer": "H0015 is the common HCPCS code for substance use disorder intensive outpatient treatment. Psychiatric intensive outpatient programs often use S9480. Confirm the code with each payer."
      },
      {
        "question": "What is a concurrent review",
        "answer": "It is a payer check during the stay. The payer approves a limited number of days and the program sends clinical updates before those days end."
      },
      {
        "question": "Why are treatment days denied after care was delivered",
        "answer": "Usually the authorization lapsed or a review was missed. Payers generally do not pay days outside the approved range."
      },
      {
        "question": "How are drug tests billed",
        "answer": "Presumptive screens commonly use 80305 to 80307. Definitive tests use G0480 to G0483 for Medicare and 80320 to 80377 for many commercial plans."
      },
      {
        "question": "What is 42 CFR Part 2",
        "answer": "It is a federal rule that protects the privacy of records from certain substance use disorder programs and sets consent requirements for sharing them."
      },
      {
        "question": "What should I do when a payer denies days of care",
        "answer": "Find the dates and the reason, check the authorization and review dates, ask about retroactive approval and appeal with a clinical summary before the deadline."
      },
      {
        "question": "Why do Medicaid plans need their own guide",
        "answer": "They often use their own codes, portals and review rules, and some pass substance use benefits to a separate vendor."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, coding or medical advice. Payer rules change often, so confirm every requirement with the payer and applicable law.",
    "readTime": "6 min read",
    "words": 1295,
    "author": "RevMedix Solutions billing team",
    "body": "Missed reviews and lapsed authorizations turn treatment days into unpaid days. Learn the levels of care, common codes and habits that keep every day billable."
  },
  {
    "slug": "eligibility-verification-first-step",
    "category": "Billing insights",
    "title": "Eligibility verification and the ten checks that stop denials before they start",
    "metaTitle": "Eligibility Verification Checklist for Behavioral Health | RevMedix",
    "metaDescription": "Bad front end data creates back end denials. Use these ten eligibility checks and a simple schedule to protect every behavioral health claim.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "Bad front end data creates back end denials. Use ten eligibility checks and a simple schedule to protect every visit before it happens.",
    "highlights": [
      "Check behavioral health benefits separately from medical benefits",
      "Verify at scheduling, before the visit and at each new month",
      "Tell patients their cost before the first session"
    ],
    "cover": {
      "src": img_eligibility_cover,
      "alt": "Eligibility verification checks for behavioral health practices",
      "width": 1200,
      "height": 630
    },
    "related": [
      "preventing-claim-denials",
      "why-behavioral-health-claims-get-denied"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "A patient completes three sessions and then receives a bill for the full amount. The plan had changed at the start of the month and nobody checked. The claims are denied, the patient is angry and your team spends days sorting it out. Every one of those problems was visible on the day of the first visit."
      },
      {
        "type": "p",
        "text": "Eligibility verification is the cheapest and most effective step in the revenue cycle. This guide shows what to check, when to check it and how to share the result with the patient."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "A patient is told coverage is active but the claim says it is not.",
          "Behavioral health benefits are different from medical benefits and nobody checked.",
          "Patients are surprised by deductibles and copays after treatment.",
          "Staff spend long stretches on hold with payers.",
          "Coverage changed in the middle of a treatment series without notice."
        ]
      },
      {
        "type": "h2",
        "text": "Ten checks to make on every new patient"
      },
      {
        "type": "table",
        "headers": [
          "What to confirm",
          "Why it matters"
        ],
        "rows": [
          [
            "Coverage is active on the date of service",
            "Claims for inactive coverage are denied and are hard to recover"
          ],
          [
            "The exact plan name and plan type",
            "Different plans under one payer have different rules"
          ],
          [
            "Behavioral health benefits and who manages them",
            "Many plans carve out mental health to a separate vendor with its own rules"
          ],
          [
            "Deductible and how much is met",
            "It decides what the patient owes at the visit"
          ],
          [
            "Copay or coinsurance for each service type",
            "Therapy, medication management and testing can differ"
          ],
          [
            "Session or visit limits",
            "Patients can reach a cap in the middle of treatment"
          ],
          [
            "Whether the service needs authorization",
            "Missing authorization is a leading cause of denial"
          ],
          [
            "In network or out of network status",
            "It changes the rate and what the patient pays"
          ],
          [
            "Telehealth coverage and any location rules",
            "Virtual visits are not covered the same way by every plan"
          ],
          [
            "Other insurance and the order of payers",
            "Billing the wrong payer first delays payment"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "When to verify"
      },
      {
        "type": "image",
        "src": img_eligibility_timeline,
        "alt": "Five points at which eligibility should be verified",
        "caption": "Verify at each of these points and record the result.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "ul",
        "items": [
          "When the visit is booked, so you can warn the patient early.",
          "About two days before the visit, to catch changes since booking.",
          "At check in, with the card in hand and the demographics confirmed.",
          "At the start of each new month, because coverage and deductibles often change then.",
          "Any time the patient mentions a new plan, a new job or a change in coverage."
        ]
      },
      {
        "type": "h2",
        "text": "Record the result so it can be used later"
      },
      {
        "type": "p",
        "text": "Verification only helps if the result is saved. Record the date, the method, the name of the representative if you called, the reference number and each benefit you confirmed. If a claim is denied for eligibility, this record is your proof."
      },
      {
        "type": "checklist",
        "title": "What to save for every verification",
        "items": [
          "Date and time of the check",
          "Source such as portal or phone call",
          "Reference number or representative name",
          "Plan, deductible, copay and limits",
          "Authorization requirement and status",
          "Out of network benefits if relevant"
        ]
      },
      {
        "type": "h2",
        "text": "Talk to the patient about cost before treatment"
      },
      {
        "type": "p",
        "text": "Patients cope better with a cost they heard about in advance. Explain in plain words what the plan covers, what they owe at each visit and what happens if they reach a limit. Provide the information in writing and invite questions. This reduces missed payments and protects the relationship."
      },
      {
        "type": "h2",
        "text": "Common mistakes to avoid"
      },
      {
        "type": "ul",
        "items": [
          "Treating a verification from last month as still valid.",
          "Checking medical benefits only and assuming mental health matches.",
          "Skipping verification for returning patients.",
          "Failing to ask for a second insurance.",
          "Forgetting to verify again when a treatment series is authorized."
        ]
      },
      {
        "type": "h2",
        "text": "Behavioral health carve outs explained"
      },
      {
        "type": "p",
        "text": "Some plans manage mental health and substance use benefits through a separate company. The card may show the medical plan on the front and a different phone number for behavioral health on the back. If you call the wrong number, you get accurate information about the wrong benefit. Ask during every check whether behavioral health is managed by another vendor and record the name, the phone number and the claims address for that vendor."
      },
      {
        "type": "h2",
        "text": "Coordination of benefits"
      },
      {
        "type": "p",
        "text": "When a patient has more than one plan, the order of payers decides who is billed first. For children covered by both parents, many plans follow the birthday rule, where the plan of the parent whose birthday falls earlier in the calendar year pays first. Other rules apply for Medicare and for court ordered coverage. Billing in the wrong order leads to denials, so confirm the order with both payers when a second plan is present."
      },
      {
        "type": "h2",
        "text": "A script for the verification call"
      },
      {
        "type": "ol",
        "items": [
          "Confirm your name, your organization and the patient identifier.",
          "Ask whether coverage is active on the date of service and the date it started.",
          "Ask who manages behavioral health benefits for this plan.",
          "Ask for the deductible, how much has been met and the copay or coinsurance for each service you bill.",
          "Ask about session or visit limits and whether they reset on a calendar year or a plan year.",
          "Ask whether the service needs authorization and how to request it.",
          "Ask about telehealth coverage and the place of service the plan expects.",
          "Ask for a reference number and the name of the representative."
        ]
      },
      {
        "type": "h2",
        "text": "A patient cost estimate worksheet"
      },
      {
        "type": "p",
        "text": "A short worksheet turns the benefit information into a number the patient can understand. The figures below are made up for illustration."
      },
      {
        "type": "table",
        "headers": [
          "Item",
          "Example"
        ],
        "rows": [
          [
            "Deductible remaining",
            "300"
          ],
          [
            "Allowed amount for the visit",
            "120"
          ],
          [
            "Patient pays toward deductible for the first visit",
            "120"
          ],
          [
            "Copay after the deductible is met",
            "30"
          ],
          [
            "Visit limit for the year",
            "20 visits"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Give the patient the estimate in writing, say that it is an estimate and explain that the plan makes the final decision when the claim is processed."
      },
      {
        "type": "h2",
        "text": "Train your team to spot red flags"
      },
      {
        "type": "ul",
        "items": [
          "A card that looks new or different from the one on file",
          "A patient who mentions a new job or a recent move",
          "A plan name that does not match the payer in your system",
          "Coverage that starts or ends in the middle of a treatment series",
          "A secondary plan that the patient forgot to mention"
        ]
      },
      {
        "type": "p",
        "text": "RevMedix verifies benefits and authorization requirements before the visit so claims start from accurate information. A free billing audit will show how many of your denials began at the front desk."
      }
    ],
    "faq": [
      {
        "question": "How early should I verify eligibility",
        "answer": "Verify when the visit is booked and again about two days before. Check again at the start of every month for ongoing care."
      },
      {
        "question": "Why check behavioral health benefits separately",
        "answer": "Many plans manage mental health through a separate vendor with different copays, limits and authorization rules than medical benefits."
      },
      {
        "question": "Does an eligibility check guarantee payment",
        "answer": "No. It confirms coverage at that moment. Payment also depends on authorization, coding, documentation and plan rules."
      },
      {
        "question": "What should I do if coverage ended",
        "answer": "Tell the patient right away, ask for updated insurance information and discuss options before treatment continues."
      },
      {
        "question": "What is a behavioral health carve out",
        "answer": "It is an arrangement where a plan hands mental health and substance use benefits to a separate company that sets its own rules, phone numbers and claims process."
      },
      {
        "question": "Who pays first when a patient has two plans",
        "answer": "It depends on the plan type and the rules that apply. For children covered by both parents many plans use the birthday rule. Confirm the order with both payers."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal or coding advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "6 min read",
    "words": 1217,
    "author": "RevMedix Solutions billing team",
    "body": "Bad front end data creates back end denials. Use ten eligibility checks and a simple schedule to protect every visit before it happens."
  },
  {
    "slug": "clean-claims-before-submission",
    "category": "Billing insights",
    "title": "Clean claims and the pre submission checks that raise your first pass acceptance",
    "metaTitle": "Clean Claims Checklist and Claim Scrubbing for Behavioral Health | RevMedix",
    "metaDescription": "A clean claim is paid on the first submission. Use this scrubbing checklist to catch errors before the payer sees them and speed up payment.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "A clean claim is paid on the first submission. Use this scrubbing checklist to catch errors before the payer sees them and get paid faster.",
    "highlights": [
      "Scrub every claim before it is released",
      "Fix clearinghouse rejections the same day",
      "Track first pass acceptance to see whether you are improving"
    ],
    "cover": {
      "src": img_clean_claims_cover,
      "alt": "Clean claims and pre submission checks",
      "width": 1200,
      "height": 630
    },
    "related": [
      "preventing-claim-denials",
      "catching-underpayments"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Every claim that has to be corrected is a claim that is paid late. The correction costs staff time, the payment waits, and sometimes the claim is lost in the cycle altogether. A clean claim, one that is accepted and paid on the first submission, is the simplest way to improve cash flow without changing how you deliver care."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "Claims bounce back from the clearinghouse and sit for days.",
          "Staff fix the same data errors over and over.",
          "Nobody knows your first pass acceptance rate.",
          "Payments arrive weeks later than they should.",
          "Rejections and denials are treated as the same problem."
        ]
      },
      {
        "type": "h2",
        "text": "Rejections and denials are different"
      },
      {
        "type": "p",
        "text": "A rejection happens when a claim fails basic checks at the clearinghouse or at the front door of the payer. The claim never enters the payer review, so you fix it and send it again. A denial happens after the payer reviews the claim and decides not to pay. Clean claim work targets rejections and prevents many denials."
      },
      {
        "type": "image",
        "src": img_claim_journey,
        "alt": "Journey of a claim from charge entry to payment posting",
        "caption": "A clean claim moves through every step without being sent back.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "h2",
        "text": "The scrubbing checklist"
      },
      {
        "type": "checklist",
        "title": "Check every claim for these items",
        "items": [
          "Patient name, date of birth and member number match the payer record",
          "The correct payer and plan are selected",
          "The rendering provider and the billing provider are correct with valid identifiers",
          "The service date and place of service are accurate",
          "Codes and modifiers match the documentation",
          "Each service points to a supported diagnosis",
          "Units are correct for the service",
          "Authorization numbers are attached where needed",
          "Secondary insurance is listed in the right order",
          "The claim is inside the filing limit"
        ]
      },
      {
        "type": "h2",
        "text": "Where claims usually break"
      },
      {
        "type": "table",
        "headers": [
          "Problem",
          "What it looks like",
          "The fix"
        ],
        "rows": [
          [
            "Demographic mismatch",
            "Name or birth date differs from the payer file",
            "Verify at every visit and update records quickly"
          ],
          [
            "Provider data error",
            "Wrong identifier or enrollment status",
            "Keep a provider data sheet for every payer"
          ],
          [
            "Modifier or code mismatch",
            "Procedure code does not fit the modifier",
            "Add edit rules that flag known combinations"
          ],
          [
            "Missing authorization",
            "No number on a service that needs one",
            "Block release until a number is present"
          ],
          [
            "Wrong order of payers",
            "Secondary billed first",
            "Confirm coordination of benefits at intake"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Combine automatic edits with human review"
      },
      {
        "type": "p",
        "text": "Software can catch missing fields and obvious mismatches at scale. People catch what the rules do not, such as a service that does not match the authorization or a note that does not support the code. The strongest process uses both. Automatic edits run first and a person reviews claims with high value or high risk."
      },
      {
        "type": "h2",
        "text": "Work rejections the same day"
      },
      {
        "type": "ul",
        "items": [
          "Review the clearinghouse report at the start of every day.",
          "Fix the cause of each rejection, not only the claim.",
          "Send corrected claims before the end of the day.",
          "Count rejections by cause each week and remove the top cause."
        ]
      },
      {
        "type": "h2",
        "text": "Measure your first pass acceptance rate"
      },
      {
        "type": "p",
        "text": "Divide the claims accepted and paid on the first submission by all claims sent in the period. Track it by payer and by service line. A rising number shows your process is improving. A falling number shows where to look."
      },
      {
        "type": "ul",
        "items": [
          "First pass acceptance rate by payer",
          "Rejections by cause",
          "Days from service to submission",
          "Days from submission to payment",
          "Claims released with known errors"
        ]
      },
      {
        "type": "h2",
        "text": "Keep data sheets for providers and payers"
      },
      {
        "type": "p",
        "text": "A large share of rejections come from information that never changes much, such as provider identifiers, tax numbers and payer settings. Keep one sheet for every provider and one for every payer so the same data is entered the same way every time."
      },
      {
        "type": "table",
        "headers": [
          "Sheet",
          "What it holds"
        ],
        "rows": [
          [
            "Provider sheet",
            "Name, credentials, individual and group identifiers, taxonomy, license, enrollment status by payer and effective dates"
          ],
          [
            "Payer sheet",
            "Payer identifier, claim format, clearinghouse settings, filing limit and any special rules"
          ],
          [
            "Practice sheet",
            "Billing address, tax number, service locations and place of service codes"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Pair every service with a supported diagnosis"
      },
      {
        "type": "p",
        "text": "Payers check that the diagnosis supports the service. A diagnosis that is vague, unrelated or missing a required detail can lead to a denial even when the claim looks complete. Make sure the provider records a diagnosis in every note, that the diagnosis shown on the claim matches the note and that each service points to the diagnosis that best supports it."
      },
      {
        "type": "h2",
        "text": "Timely filing and how to stay inside it"
      },
      {
        "type": "p",
        "text": "Each payer sets a time limit for submitting a claim, and the limits differ. A claim that misses the window is usually lost. Set an internal goal that is much shorter than the shortest payer limit, and track the age of every unsubmitted charge."
      },
      {
        "type": "ul",
        "items": [
          "Run a report of unbilled charges every day.",
          "Escalate any charge that is waiting for a signature, a code or a record.",
          "Keep proof of submission such as the clearinghouse acceptance report.",
          "Resubmit corrected claims quickly because the original filing date may not protect you."
        ]
      },
      {
        "type": "h2",
        "text": "A daily and weekly rhythm"
      },
      {
        "type": "ol",
        "items": [
          "Every morning review the clearinghouse report and fix rejected claims.",
          "Every day release claims that pass the scrub and hold those that do not.",
          "Every week review unbilled charges and claims waiting for payer response.",
          "Every month review first pass acceptance and the top rejection causes."
        ]
      },
      {
        "type": "h3",
        "text": "Training new staff"
      },
      {
        "type": "ul",
        "items": [
          "Give every new biller the payer sheets and the scrubbing checklist on the first day.",
          "Review their first claims before they are released.",
          "Share the top rejection causes from the last month.",
          "Ask them to suggest rules that would have caught a recent error."
        ]
      },
      {
        "type": "p",
        "text": "RevMedix scrubs and reviews claims before they reach the payer so more of them are paid the first time. A free billing audit will show how clean your claims are today."
      }
    ],
    "faq": [
      {
        "question": "What is a clean claim",
        "answer": "A clean claim has complete and accurate information and is accepted and paid on the first submission without correction."
      },
      {
        "question": "What is the difference between a rejection and a denial",
        "answer": "A rejection stops at the clearinghouse or the front door of the payer and can be corrected and resent. A denial is a decision to not pay after the payer reviews the claim."
      },
      {
        "question": "How do I calculate first pass acceptance",
        "answer": "Divide the claims paid on the first submission by the total claims submitted in the period, then track it by payer."
      },
      {
        "question": "How fast should rejections be fixed",
        "answer": "Fix them the same day when possible so the claim stays well inside the filing limit."
      },
      {
        "question": "What are the most common causes of rejected claims",
        "answer": "Demographic mismatches, provider identifier errors, missing authorization numbers, wrong payer selection and code or modifier mismatches are among the most common."
      },
      {
        "question": "Why keep provider and payer data sheets",
        "answer": "They make sure the same data is entered the same way every time, which removes many repeat rejections caused by typing or outdated information."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal or coding advice. Payer rules change often, so confirm every requirement with the payer.",
    "readTime": "6 min read",
    "words": 1120,
    "author": "RevMedix Solutions billing team",
    "body": "A clean claim is paid on the first submission. Use this scrubbing checklist to catch errors before the payer sees them and get paid faster."
  },
  {
    "slug": "catching-underpayments",
    "category": "Billing insights",
    "title": "Paid is not the same as properly paid and how to catch underpayments",
    "metaTitle": "How to Catch Underpayments in Behavioral Health Billing | RevMedix",
    "metaDescription": "A payment that arrives is not proof it was correct. Learn how to compare payments to expected rates and recover short paid claims.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "A payment that arrives is not proof it was correct. Learn how to compare each payment to the expected rate and recover money that is easy to miss.",
    "highlights": [
      "Build an expected rate table for each payer and code",
      "Compare every payment to the expected amount",
      "Dispute shortfalls with proof and track patterns"
    ],
    "cover": {
      "src": img_underpayments_cover,
      "alt": "Catching underpayments in behavioral health billing",
      "width": 1200,
      "height": 630
    },
    "related": [
      "clean-claims-before-submission",
      "in-network-vs-out-of-network"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Most practices watch denials closely. Fewer watch the claims marked as paid. Yet a claim paid below the contracted rate is lost revenue that no report will flag on its own. Each short payment may look small. Across hundreds of claims in a year, the gap becomes real money."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound familiar",
        "items": [
          "Payments post and nobody checks whether the amount was right.",
          "You do not have a clear table of expected rates for each payer.",
          "Adjustments are accepted without asking why.",
          "Payers change fee schedules and nobody notices.",
          "Write offs include amounts that were never truly contractual."
        ]
      },
      {
        "type": "h2",
        "text": "Why underpayments happen"
      },
      {
        "type": "ul",
        "items": [
          "The payer loaded an old or wrong fee schedule.",
          "A modifier or a unit count was handled in a way that reduced payment.",
          "A bundling edit removed a service that should be paid separately.",
          "A contract rate increase was never applied.",
          "The payment was reduced for a reason that does not match the contract."
        ]
      },
      {
        "type": "h2",
        "text": "A simple review loop"
      },
      {
        "type": "image",
        "src": img_underpayment_loop,
        "alt": "Six step loop for finding and recovering underpayments",
        "caption": "Review every payment against what you should have received.",
        "width": 1200,
        "height": 600
      },
      {
        "type": "ol",
        "items": [
          "Load contracted or expected rates for each payer and code.",
          "Post every payment with its adjustments.",
          "Compare the amount paid to the expected amount for each line.",
          "Flag lines that fall below the expected amount.",
          "Dispute each shortfall with proof such as the contract rate and the remittance.",
          "Track patterns by payer and by code to catch repeat problems."
        ]
      },
      {
        "type": "h2",
        "text": "An example with made up numbers"
      },
      {
        "type": "table",
        "headers": [
          "Line",
          "Amount"
        ],
        "rows": [
          [
            "Billed amount",
            "200"
          ],
          [
            "Contracted rate",
            "150"
          ],
          [
            "Payer paid",
            "128"
          ],
          [
            "Short paid and flagged for follow up",
            "22"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The numbers above are made up for illustration. The point is that the claim shows as paid, no denial exists and only a comparison to the contracted rate reveals the shortfall."
      },
      {
        "type": "h2",
        "text": "What to include in a dispute"
      },
      {
        "type": "ul",
        "items": [
          "The claim number and the date of service",
          "The remittance showing the amount paid",
          "The contracted rate or fee schedule page",
          "The code, the units and any modifier billed",
          "A clear request for the amount you believe is owed"
        ]
      },
      {
        "type": "h2",
        "text": "Review adjustments too"
      },
      {
        "type": "p",
        "text": "Not every adjustment is valid. Contractual adjustments should match the contracted rate. Adjustments for patient responsibility should match the plan benefits. Unexplained reductions deserve a question. Teach staff to look at the reason for every adjustment code before it is accepted."
      },
      {
        "type": "h2",
        "text": "Make it a routine"
      },
      {
        "type": "ul",
        "items": [
          "Compare payments to expected rates every week.",
          "Review the top payers and top codes every month.",
          "Check rates again whenever a payer announces a fee schedule update.",
          "Keep a log of disputes and results to see which payers respond."
        ]
      },
      {
        "type": "h2",
        "text": "Where to find your expected rates"
      },
      {
        "type": "ul",
        "items": [
          "Your signed contract and its fee schedule exhibits",
          "The fee schedule section of the payer portal",
          "Past remittances for the same code from the same payer",
          "Written notices of rate changes from the payer"
        ]
      },
      {
        "type": "p",
        "text": "Load the rates into a simple table with the payer, the code, the modifier and the expected amount. Update it whenever a fee schedule changes."
      },
      {
        "type": "h2",
        "text": "Common underpayment patterns in behavioral health"
      },
      {
        "type": "table",
        "headers": [
          "Pattern",
          "What to check"
        ],
        "rows": [
          [
            "A longer psychotherapy code paid at the rate of a shorter one",
            "Compare the code on the claim to the code on the remittance"
          ],
          [
            "Add on codes that are not paid with an E and M visit",
            "Check whether the payer bundled or denied the add on line"
          ],
          [
            "Telehealth visits paid at a different rate than in person visits",
            "Compare to the contract terms for telehealth"
          ],
          [
            "Drug billed per milligram that is paid for fewer units than billed",
            "Compare the units paid to the units billed"
          ],
          [
            "A new fee schedule year that was loaded late",
            "Check payments in the first months of each year against the new rates"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Set a rule for what to review"
      },
      {
        "type": "ul",
        "items": [
          "Start by reviewing every line for your top payers.",
          "Flag any line paid below the expected amount by more than a small dollar threshold.",
          "Review all lines for new codes or new payers until you trust the pattern.",
          "Review adjustments with unusual reason codes even when the amount looks close."
        ]
      },
      {
        "type": "h2",
        "text": "Know your dispute deadlines"
      },
      {
        "type": "p",
        "text": "Contracts often set a time limit for disputing a payment. Write the limit for each payer in your rule sheet. When a shortfall is found, send the dispute right away and keep a record of the reply. If the payer does not respond, escalate to the provider relations representative and keep notes of each contact."
      },
      {
        "type": "h2",
        "text": "Report what you recover"
      },
      {
        "type": "ul",
        "items": [
          "Total dollars flagged and total dollars recovered by payer",
          "Most common causes of underpayment",
          "Time from flag to recovery",
          "Payers that need contract follow up"
        ]
      },
      {
        "type": "p",
        "text": "RevMedix compares payments to expected reimbursement as part of every account. A free billing audit will show whether your claims are being paid correctly."
      }
    ],
    "faq": [
      {
        "question": "What is an underpayment",
        "answer": "It is a claim that was paid, but for less than the contracted or expected rate for the services billed."
      },
      {
        "question": "How do I know what I should have been paid",
        "answer": "Build an expected rate table from your contracts and fee schedules for each payer, code and modifier."
      },
      {
        "question": "Can I dispute an underpayment",
        "answer": "Yes. Send proof of the contracted rate and the remittance and ask for the shortfall. Check the dispute deadline in your contract."
      },
      {
        "question": "How often should I review payments",
        "answer": "Compare payments every week and review patterns by payer and code every month."
      },
      {
        "question": "Where do I find the rate I should be paid",
        "answer": "Use your signed contract and its fee schedule, the payer portal fee schedule and past remittances for the same code."
      },
      {
        "question": "How common are underpayments",
        "answer": "They are common enough that every practice should check, but the amount varies by payer and contract. Only a comparison to expected rates will show your own gap."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal or contract advice. Review your payer contracts for dispute rules and deadlines.",
    "readTime": "5 min read",
    "words": 934,
    "author": "RevMedix Solutions billing team",
    "body": "A payment that arrives is not proof it was correct. Learn how to compare each payment to the expected rate and recover money that is easy to miss."
  },
  {
    "slug": "in-network-vs-out-of-network",
    "category": "Billing insights",
    "title": "In network or out of network and how psychiatry practices should decide",
    "metaTitle": "In Network vs Out of Network for Psychiatry Practices | RevMedix",
    "metaDescription": "There is no single right answer. Compare in network and out of network models and decide with your payer mix, costs and patients in mind.",
    "date": "December 15, 2026",
    "isoDate": "2026-12-15",
    "summary": "There is no single right answer. Compare the two models, weigh your payer mix and costs and choose the path that fits your practice and patients.",
    "highlights": [
      "Compare contracted rates to your real cost per session",
      "Plan credentialing months before you need it",
      "Verify benefits carefully when you are out of network"
    ],
    "cover": {
      "src": img_network_cover,
      "alt": "In network or out of network for psychiatry practices",
      "width": 1200,
      "height": 630
    },
    "related": [
      "catching-underpayments",
      "eligibility-verification-first-step"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Many practices choose a network model by habit. They join a few plans because patients ask, or they stay out of network because the rates look low. A decision this large deserves real numbers. It affects how many patients you can see, what you collect per visit, how much work billing takes and how stable your income is."
      },
      {
        "type": "callout",
        "tone": "pain",
        "title": "Does this sound like a decision you are facing",
        "items": [
          "Patients keep asking whether you take their insurance.",
          "Contracted rates look lower than your cost per session.",
          "Credentialing sounds slow and confusing.",
          "Out of network billing feels uncertain for patients.",
          "You are not sure which payers matter most to your patient base."
        ]
      },
      {
        "type": "h2",
        "text": "How the two models compare"
      },
      {
        "type": "table",
        "headers": [
          "Topic",
          "In network",
          "Out of network"
        ],
        "rows": [
          [
            "Rates",
            "Set by contract with the payer",
            "Set by you, with reimbursement depending on the plan"
          ],
          [
            "Patient volume",
            "Often steadier because patients search by plan",
            "Depends on patients who choose to pay or seek reimbursement"
          ],
          [
            "Patient cost",
            "Copay or coinsurance at the contracted rate",
            "Patients may pay more up front and seek reimbursement"
          ],
          [
            "Authorization and rules",
            "Payer rules and audits apply",
            "Fewer payer rules but benefits still matter"
          ],
          [
            "Billing work",
            "Claims, authorizations and follow up for each plan",
            "Claims or receipts for patients and strong collection work"
          ],
          [
            "Credentialing",
            "Required for each payer",
            "Not required to be paid but may be needed for some services"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Questions to answer before you decide"
      },
      {
        "type": "ol",
        "items": [
          "What is your real cost to deliver one session or one visit including staff time and billing cost.",
          "Which payers cover the patients you already see.",
          "How do contracted rates compare to your cost and to what you charge now.",
          "How much demand do you have from patients who prefer or require an in network provider.",
          "How long can you manage cash flow while credentialing is in progress.",
          "Do you have the systems to track authorizations and underpayments across plans."
        ]
      },
      {
        "type": "h2",
        "text": "Credentialing takes time"
      },
      {
        "type": "p",
        "text": "Credentialing and contracting can take several months for each payer, and the work does not pay until you are fully approved. Plan well ahead. Keep a clean provider profile current, gather licenses and documents in advance and track every application with a date and a contact. Missing documents are one of the most common reasons for delay."
      },
      {
        "type": "h2",
        "text": "A mixed model can work"
      },
      {
        "type": "p",
        "text": "Some practices join the few plans that make up most of their demand and stay out of network with the others. Others keep a limited number of in network slots and reserve the rest for out of network patients. The right mix depends on your payer data and your capacity."
      },
      {
        "type": "h2",
        "text": "Billing implications either way"
      },
      {
        "type": "ul",
        "items": [
          "In network practices need strong eligibility, authorization and denial work.",
          "In network practices need underpayment checks against contracted rates.",
          "Out of network practices need clear financial policies and written estimates for patients.",
          "Out of network practices need accurate benefit checks so patients know what to expect.",
          "Both models need clean claims and accurate documentation."
        ]
      },
      {
        "type": "h2",
        "text": "A simple way to compare the two models"
      },
      {
        "type": "p",
        "text": "The method matters more than any single number. For each model estimate how many visits you can deliver each month, what you collect per visit after write offs and what each visit costs you. The figures below are made up for illustration and your own numbers will differ."
      },
      {
        "type": "table",
        "headers": [
          "Model",
          "Visits each month",
          "Collected per visit",
          "Cost per visit",
          "Margin each month"
        ],
        "rows": [
          [
            "In network",
            "100",
            "140",
            "105",
            "3500"
          ],
          [
            "Out of network",
            "55",
            "195",
            "105",
            "4950"
          ]
        ]
      },
      {
        "type": "p",
        "text": "In this example the out of network model earns more on fewer visits. Change the volume, the collection rate or the cost and the answer can reverse. Use your own data and revisit it every year."
      },
      {
        "type": "h2",
        "text": "Questions to ask before you sign a payer contract"
      },
      {
        "type": "ul",
        "items": [
          "What is the fee schedule for each code I bill and how often does it change",
          "Does the payer require authorization for the services I provide",
          "What are the filing and appeal limits",
          "How are telehealth visits paid compared with in person visits",
          "How will I be notified of rate changes",
          "What is the process to leave the contract and how much notice is required"
        ]
      },
      {
        "type": "h2",
        "text": "Credentialing checklist"
      },
      {
        "type": "checklist",
        "title": "Gather these before you apply",
        "items": [
          "A current and complete CAQH profile",
          "State license and any required registrations",
          "Individual and group identifiers and taxonomy",
          "Malpractice insurance certificate",
          "Board certification or education documents",
          "A work history with any gaps explained",
          "Practice location, tax number and a completed tax form"
        ]
      },
      {
        "type": "h2",
        "text": "Negotiating rates"
      },
      {
        "type": "ul",
        "items": [
          "Ask for the full fee schedule before you sign.",
          "Compare the rates with your cost per visit and with public benchmarks.",
          "Ask whether the payer has a rate review process for specialty services.",
          "Share information about your quality, access and the needs you serve.",
          "Record every request and reply in writing."
        ]
      },
      {
        "type": "p",
        "text": "RevMedix supports practices in either model with eligibility, claims, follow up and reporting. A free billing audit can use your own data to show how your current payer mix is performing."
      }
    ],
    "faq": [
      {
        "question": "Is in network or out of network better for a psychiatry practice",
        "answer": "Neither is always better. It depends on your payer mix, your cost per visit, the demand from patients and your capacity to manage billing."
      },
      {
        "question": "How long does credentialing take",
        "answer": "It often takes several months and varies by payer. Start early and track each application closely."
      },
      {
        "question": "Can I be in network with some plans and out of network with others",
        "answer": "Yes. Many practices use a mixed model based on which plans cover most of their patients."
      },
      {
        "question": "Why does benefit verification matter more out of network",
        "answer": "Patients need to know what the plan may reimburse and what they owe, so accurate benefit checks prevent surprises and unpaid balances."
      },
      {
        "question": "How do I compare in network and out of network income",
        "answer": "Estimate visits each month, the amount collected per visit and the cost per visit for each model, then compare the monthly margin using your own data."
      },
      {
        "question": "What should I gather for credentialing",
        "answer": "A current CAQH profile, license, identifiers, malpractice insurance, education documents, work history and practice details."
      }
    ],
    "disclaimer": "This article is general information for providers and is not legal, financial or contract advice. Payer rules and contract terms vary, so review them carefully.",
    "readTime": "5 min read",
    "words": 984,
    "author": "RevMedix Solutions billing team",
    "body": "There is no single right answer. Compare the two models, weigh your payer mix and costs and choose the path that fits your practice and patients."
  }
];

// Posts written as Markdown files (src/content/blog) are listed first, newest first.
export const RESOURCES = [...markdownPosts, ...CODE_POSTS];
