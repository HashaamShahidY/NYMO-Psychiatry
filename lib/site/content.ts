// NYMO Psychiatry: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief. Inner pages reuse that copy until their own
// copy arrives (brief: "Copy for the other 12 pages follows separately").
// Content rules (brief): software only, never patient care; no suicide risk score, rating or
// traffic light anywhere (NICE NG225); say "patients" and "people living with a mental illness".
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName = "consult" | "dash" | "risk" | "meds" | "scales" | "rx" | "yp" | "portal" | "video" | "ai" | "security";
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string;
  mock: MockName; step: number;
  section: { h2: string; p: string[]; ticks?: string[]; callout?: string };
  features: number[]; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Psychiatry",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://www.nymopsychiatry.co.uk", // the live site answers on www
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  strap: "Practice management and clinical software for psychiatry.",
  notice: "NYMO provides software to healthcare organisations and does not offer patient care. If you need urgent mental health support, call NHS 111. In an emergency, call 999.",
};

// Footer column 5. NYMO Neuro: add the link when that site is live (brief), so it has no href yet.
export const SUITE: [string, string | null][] = [
  ["NYMO Neuro", null],
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Rx", "https://www.nymorx.com/"],
  ["NYMO PMR", "https://www.nymopmr.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets
export const NAV: NavGroup[] = [
  {
    id: "clinical", label: "Clinical",
    promo: { title: "One consultation screen", text: "History, Mental State Examination, risk, prescribing and the GP letter, together.", href: "/psychiatric-assessment-software/", cta: "See psychiatric assessments" },
    items: [
      ["Psychiatric assessments", "/psychiatric-assessment-software/", "History, Mental State Examination, rating scales and reports"],
      ["Risk assessment and documentation", "/mental-health-risk-documentation/", "Risk formulation, safety plans and review dates"],
      ["Psychiatric prescribing", "/psychiatric-prescribing-software/", "NYMO Rx private prescribing, dose history and secure signing"],
      ["Medication management and monitoring", "/medication-monitoring/", "Reviews due, outstanding monitoring and treatment plans"],
      ["Child and adolescent psychiatry", "/child-adolescent-psychiatry-software/", "Parent and carer contacts, consent, school information and age-suitable forms"],
    ],
  },
  {
    id: "practice", label: "Practice",
    promo: { title: "Spend less of your evening writing letters", text: "NYMO Smart AI drafts notes, reports and GP letters for you to review and approve.", href: "/ai-scribe-psychiatry/", cta: "How NYMO Smart AI works" },
    items: [
      ["Practice management", "/psychiatry-practice-management-software/", "Dashboard, booking, records, payments and reporting"],
      ["Online psychiatry and video", "/online-psychiatry-software/", "Booking, video, notes and follow-up for remote practice"],
      ["Patient portal", "/patient-portal/", "What patients see and do online"],
      ["AI scribe and reporting", "/ai-scribe-psychiatry/", "Notes, reports and GP letters, with clinician approval"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs (brief section 14). Answers may contain links (trusted copy).
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Psychiatry?", "It is practice management and clinical software for UK psychiatrists. It covers booking, assessments, prescribing, reports, follow-up and payments."],
  ["Is it suitable for a solo psychiatrist?", "Yes. It is designed for solo psychiatrists as well as clinics and larger teams."],
  ["Can I record a Mental State Examination?", "Yes. There is a structured section for it in the consultation screen."],
  ["Which questionnaires are included?", "PHQ-9, GAD-7 and DASS-21 are supported. Ask us about any others your practice uses."],
  ["Does the software calculate a suicide risk score?", "No. It helps you document your own assessment, risk formulation and safety plan, and set a date to review them."],
  ["Does the AI make a diagnosis?", "No. It drafts notes, reports and letters. You review and approve everything."],
  ["Can I use it without prescribing?", "Yes. NYMO Rx is optional."],
  ["Do you support ADHD and autism services?", "If ADHD and autism assessment is your main service, NYMO Neuro is designed for that work. We can help you choose the right option."],
  ["How is patient data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "Plans start from £149 + VAT per month. The right plan depends on your team size and the features you need. <a href=\"/pricing/\">See pricing</a>."],
];

// Clinic workflow (brief section 5): six steps. Third value = who it involves.
export const WORKFLOW: [title: string, text: string, who: string][] = [
  ["Booking", "Patients choose an appointment and pay a deposit if you need one.", "Patient and practice team"],
  ["Before the visit", "They complete their history, questionnaires and consent online.", "Patient"],
  ["Assessment", "You record the history, Mental State Examination and clinical risk.", "Psychiatrist"],
  ["Report", "Draft, check, approve and share your report or GP letter.", "Psychiatrist"],
  ["Treatment", "Agree the care plan and prescribe through NYMO Rx.", "Psychiatrist and patient"],
  ["Follow-up", "Keep reviews, monitoring and outcomes in view.", "Psychiatrist and practice team"],
];

// Platform features (brief section 6). The only cards with icons (brief: icons on feature cards only).
export const FEATURES: Card[] = [
  { icon: "layout", t: "Psychiatry dashboard", p: "See assessments, risk reviews and medication reviews that are due, and reports waiting for approval.", l: ["Practice management", "/psychiatry-practice-management-software/"] },
  { icon: "clipboard", t: "Mental State Examination", p: "Record your findings in a structured section within the consultation.", l: ["Psychiatric assessments", "/psychiatric-assessment-software/"] },
  { icon: "chart", t: "Rating scales", p: "Use PHQ-9, GAD-7 and DASS-21, and see how scores change over time.", l: ["Psychiatric assessments", "/psychiatric-assessment-software/"] },
  { icon: "pen", t: "Private prescribing", p: "Prescribe electronically through NYMO Rx, with dose history close to hand.", l: ["Psychiatric prescribing", "/psychiatric-prescribing-software/"] },
  { icon: "video", t: "Booking and video", p: "Offer online booking, send reminders and hold video consultations.", l: ["Online psychiatry and video", "/online-psychiatry-software/"] },
  { icon: "card", t: "Payments and invoices", p: "Take deposits, send invoices and see outstanding balances.", l: ["Practice management", "/psychiatry-practice-management-software/"] },
];

/* ---------- real-life photos ----------
   Brief: "natural photos of calm consultations, in person and by video". Avoid people holding their
   heads, dark rooms, rain, broken or tangled heads, brain clip art, loose pills and empty couches.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there yet is left out. */
const PH = {
  listening: ["clinician-listening", "A clinician with a clipboard listens to a woman in a bright consulting room"],
  first: ["first-conversation", "A clinician in glasses smiles as she takes notes during a conversation"],
  practice: ["practice-colleagues", "Two colleagues looking at a laptop on a desk by the window"],
  young: ["young-person", "A young person in a hoodie sits on a sofa, talking with a clinician who is taking notes"],
  video: ["video-consultation", "A woman at home smiles and waves during a video call on her laptop"],
  home: ["patient-at-home", "A woman at home smiles on the phone beside her laptop and notebook"],
  treatment: ["treatment-talk", "A man on a sofa explains something to a clinician who is listening closely"],
  review: ["review-meeting", "Two women talking at a round table beside a window"],
  calm: ["calm-conversation", "A clinician leans in to listen to a woman sitting on a pale blue sofa"],
  writing: ["writing-up", "A man smiles while working on a laptop in a light living room"],
  typing: ["secure-typing", "Hands typing on a laptop at a dark wooden desk"],
  training: ["team-training", "A woman points something out to a colleague on a computer screen"],
} satisfies Record<string, PhotoRef>;

export const HOME_PHOTO: PhotoRef = PH.training;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/psychiatry-practice-management-software/": PH.practice, "/psychiatric-assessment-software/": PH.listening,
  "/psychiatric-prescribing-software/": PH.treatment, "/medication-monitoring/": PH.review,
  "/child-adolescent-psychiatry-software/": PH.young, "/mental-health-risk-documentation/": PH.calm,
  "/patient-portal/": PH.home, "/online-psychiatry-software/": PH.video,
  "/ai-scribe-psychiatry/": PH.writing, "/security-compliance-integrations/": PH.typing,
};

// Who we support (brief section 4): whole card clickable, no icons
export const AUDIENCES: Card[] = [
  { t: "Solo psychiatrists", p: "Run bookings, notes, prescribing, letters and invoices without a large admin team.", l: ["Practice management", "/psychiatry-practice-management-software/"], img: PH.first },
  { t: "Psychiatric clinics", p: "Give clinicians and administrators one shared view of the caseload.", l: ["Practice management", "/psychiatry-practice-management-software/"], img: PH.practice },
  { t: "Child and adolescent services", p: "Keep parent, carer and school information organised alongside the young person's record.", l: ["Child and adolescent psychiatry", "/child-adolescent-psychiatry-software/"], img: PH.young },
  { t: "Online psychiatry providers", p: "Book, consult, prescribe and follow up with patients remotely.", l: ["Online psychiatry and video", "/online-psychiatry-software/"], img: PH.video },
];

// Security and governance (brief section 12)
export const SECURITY: { t: string; p: string }[] = [
  { t: "Controlled access", p: "Role-based permissions help you limit who can open clinical notes and who sees only booking or payment details." },
  { t: "Clear audit trail", p: "See who viewed or changed a record, and when." },
  { t: "UK data hosting", p: "Patient data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
  { t: "Clinical safety", p: "DCB0129 clinical safety documentation, with support for your own DCB0160 duties." },
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Booking, records and day-to-day practice management.", "Cl", true],
  ["NYMO Rx", "Electronic private prescribing.", "Rx", true],
  ["NYMO Smart AI", "Notes, reports and letters drafted for your approval.", "AI", false],
  ["NYMO Neuro", "Software for ADHD and autism assessment services.", "Ne", false],
  ["NYMO Pay", "Deposits, invoices and patient payments.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there)
export const INTEGRATIONS: [name: string, logo: string][] = [
  ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"], ["WhatsApp Business", "whatsapp"],
  ["Stripe", "stripe"], ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const IMPLEMENTATION: [string, string][] = [
  ["Plan", "We learn how you assess, prescribe, report and bill."],
  ["Configure", "We set up your templates, questionnaires, letters and user roles."],
  ["Move and train", "We help import your existing records and train you and your team."],
  ["Go live", "You start seeing patients with UK-based support on hand."],
];

export const CONNECTED = [
  "A psychiatric consultation produces a lot of work: a detailed history, an examination, a view on risk, a treatment plan, a prescription and a letter to the GP. General clinic software handles the booking and leaves you to manage the rest.",
  "NYMO Psychiatry brings these steps together. You can see what has been completed and what still needs your attention before the patient leaves.",
];
export const PORTAL_LIST = ["Complete history forms and questionnaires", "Give consent online", "Manage appointments and join video calls", "Receive approved reports and letters", "Pay invoices"];

/* Inner pages (sitemap 2-11). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which workflow step opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/psychiatry-practice-management-software/", group: "Practice", h1: "Psychiatry practice management software",
    title: "Practice Management for Psychiatrists | NYMO Psychiatry",
    meta: "Practice management for psychiatrists and private clinics in the UK: one place for booking, records, payments, invoices and reporting.",
    lead: "Practice management for psychiatrists and private clinics: a dashboard, booking, records, payments and reporting in one place.",
    mock: "dash", step: 0,
    section: { h2: "Keep your attention on the patient, not the software", p: CONNECTED,
      ticks: ["Run bookings, notes, prescribing, letters and invoices without a large admin team", "Give clinicians and administrators one shared view of the caseload", "Take deposits, send invoices and see outstanding balances"] },
    features: [0, 4, 5, 1, 2, 3], related: ["/psychiatric-assessment-software/", "/online-psychiatry-software/", "/pricing/"], faqs: [0, 1, 6, 9],
  },
  {
    slug: "/psychiatric-assessment-software/", group: "Clinical", h1: "Psychiatric assessment software",
    title: "Psychiatric Assessment Software | NYMO Psychiatry",
    meta: "Psychiatric assessment software for UK psychiatrists. Record the history, Mental State Examination, rating scales and report in one screen.",
    lead: "History, Mental State Examination, rating scales and reports, all from one consultation screen.",
    mock: "scales", step: 2,
    section: { h2: "Progress you can talk through with patients",
      p: ["Take the history, record the Mental State Examination, document risk, prescribe and prepare the GP letter, all from one consultation screen.", "View questionnaire results over time, beside your clinical notes."],
      ticks: ["Record your findings in a structured Mental State Examination section", "Use PHQ-9, GAD-7 and DASS-21, and see how scores change over time", "Draft, check, approve and share your report or GP letter"],
      callout: "Scores inform the conversation. They do not make the diagnosis." },
    features: [1, 2, 0], related: ["/mental-health-risk-documentation/", "/ai-scribe-psychiatry/", "/medication-monitoring/"], faqs: [2, 3, 0, 5],
  },
  {
    slug: "/psychiatric-prescribing-software/", group: "Clinical", h1: "Psychiatric prescribing software",
    title: "Psychiatric Prescribing Software | NYMO Rx | NYMO Psychiatry",
    meta: "Psychiatric prescribing software for UK psychiatrists. Prescribe privately through NYMO Rx, with dose history and secure signing.",
    lead: "Private prescribing through NYMO Rx, with dose history close to hand and secure signing.",
    mock: "rx", step: 4,
    section: { h2: "Prescribe from the consultation, with dose history close to hand",
      p: ["Prescribe electronically through NYMO Rx, with dose history close to hand.", "Agree the care plan and prescribe from the same record. Dose history and treatment plans stay with the patient's record."],
      callout: "Do not prescribe? You can use NYMO Psychiatry for assessments and practice management without NYMO Rx." },
    features: [3, 0, 1], related: ["/medication-monitoring/", "/psychiatric-assessment-software/", "/security-compliance-integrations/"], faqs: [6, 0, 8],
  },
  {
    slug: "/medication-monitoring/", group: "Clinical", h1: "Medication management and monitoring",
    title: "Medication Monitoring Software for Psychiatry | NYMO",
    meta: "Medication monitoring for psychiatry. See which reviews are due and what is still outstanding, with dose history beside the treatment plan.",
    lead: "Reviews due, outstanding monitoring and treatment plans, kept in view for every patient.",
    mock: "meds", step: 5,
    section: { h2: "Medication reviews that stay visible",
      p: ["See whose medication review is due and where monitoring is still outstanding. Dose history and treatment plans stay with the patient's record.", "Reviews that are due appear on your dashboard, so follow-up stays in view."] },
    features: [0, 3, 2], related: ["/psychiatric-prescribing-software/", "/mental-health-risk-documentation/", "/psychiatry-practice-management-software/"], faqs: [6, 0, 8],
  },
  {
    slug: "/child-adolescent-psychiatry-software/", group: "Clinical", h1: "Child and adolescent psychiatry software",
    title: "Child and Adolescent Psychiatry Software | NYMO Psychiatry",
    meta: "Child and adolescent psychiatry software that keeps carer contacts, consent, school information and age-suitable forms with the record.",
    lead: "Parent and carer contacts, consent, school information and age-suitable forms, alongside the young person's record.",
    mock: "yp", step: 1,
    section: { h2: "The young person's record, with the people around them",
      p: ["Keep parent, carer and school information organised alongside the young person's record.", "Record consent, keep contacts in one place and send age-suitable forms before the appointment."] },
    features: [1, 4, 0], related: ["/psychiatric-assessment-software/", "/patient-portal/", "/online-psychiatry-software/"], faqs: [0, 1, 8],
  },
  {
    slug: "/mental-health-risk-documentation/", group: "Clinical", h1: "Risk assessment and documentation",
    title: "Mental Health Risk Documentation Software | NYMO Psychiatry",
    meta: "Mental health risk documentation in your own words: formulation, safety plan and review date. NYMO does not calculate risk scores.",
    lead: "Mental health risk documentation in your own words, with formulations, safety plans and review dates on the record.",
    mock: "risk", step: 2,
    section: { h2: "Risk recorded in your own words",
      p: ["Risk changes, and it cannot be reduced to a score. NYMO gives you space to document your formulation, what helps keep the patient safe and when you will review it.", "Risk reviews that are due appear on your dashboard."],
      callout: "NYMO does not calculate a suicide risk score or give a rating. It helps you document your own assessment, risk formulation and safety plan, and set a date to review them." },
    features: [1, 0, 4], related: ["/psychiatric-assessment-software/", "/medication-monitoring/", "/ai-scribe-psychiatry/"], faqs: [4, 0, 8],
  },
  {
    slug: "/patient-portal/", group: "Practice", h1: "Patient portal for psychiatry practices",
    title: "Patient Portal for Psychiatry Practices | NYMO Psychiatry",
    meta: "A patient portal for psychiatry practices. Patients complete forms, give consent, join video calls, receive approved letters and pay invoices.",
    lead: "What patients see and do online: forms, consent, appointments, approved letters and invoices.",
    mock: "portal", step: 1,
    section: { h2: "A private, simple way for patients to stay in touch with your practice",
      p: ["Many patients want to share information before an appointment without long phone calls. The NYMO Patient Portal lets them do it in their own time."],
      ticks: PORTAL_LIST },
    features: [4, 5, 2], related: ["/online-psychiatry-software/", "/psychiatry-practice-management-software/", "/child-adolescent-psychiatry-software/"], faqs: [0, 8, 9],
  },
  {
    slug: "/online-psychiatry-software/", group: "Practice", h1: "Online psychiatry and video consultations",
    title: "Online Psychiatry Software and Video Consultations | NYMO",
    meta: "Online psychiatry software for UK practices. Book, consult by video, write notes, prescribe and follow up with patients remotely.",
    lead: "Online psychiatry software for remote practice: booking, video, notes and follow-up in one place.",
    mock: "video", step: 0,
    section: { h2: "Book, consult, prescribe and follow up remotely",
      p: ["Offer online booking, send reminders and hold video consultations.", "Patients choose an appointment, pay a deposit if you need one and complete their history, questionnaires and consent online before the visit."] },
    features: [4, 5, 3], related: ["/patient-portal/", "/psychiatric-prescribing-software/", "/psychiatry-practice-management-software/"], faqs: [0, 1, 6],
  },
  {
    slug: "/ai-scribe-psychiatry/", group: "Practice", h1: "AI scribe and psychiatric reporting",
    title: "AI Scribe for Psychiatrists | Reports and GP Letters | NYMO",
    meta: "An AI scribe for psychiatrists. NYMO Smart AI drafts notes, reports and GP letters for you to review and approve. The AI does not diagnose.",
    lead: "An AI scribe for psychiatrists: notes, reports and GP letters drafted by NYMO Smart AI, with clinician approval every time.",
    mock: "ai", step: 3,
    section: { h2: "Spend less of your evening writing letters",
      p: ["NYMO Smart AI drafts consultation notes, reports and GP letters for you to review. You can correct the wording, remove anything that should not be shared and approve the final version."],
      callout: "The AI does not diagnose, assess risk or choose treatment. Every document needs a clinician's approval." },
    features: [1, 2, 0], related: ["/psychiatric-assessment-software/", "/mental-health-risk-documentation/", "/security-compliance-integrations/"], faqs: [5, 0, 8],
  },
  {
    slug: "/security-compliance-integrations/", group: null, h1: "Compliance, security and integrations",
    title: "Security, Compliance and Integrations | NYMO Psychiatry",
    meta: "Security and integrations for psychiatry: UK data hosting, role-based access, audit trails, clinical safety and the tools NYMO connects with.",
    lead: "Assurance, data protection, access controls and connected systems.",
    mock: "security", step: 3,
    section: { h2: "Built for some of the most sensitive records in healthcare", p: ["Data is held in the UK, access is controlled by role and activity is recorded in an audit trail."] },
    features: [], related: ["/psychiatry-practice-management-software/", "/ai-scribe-psychiatry/", "/pricing/"], faqs: [8, 5, 4],
  },
];

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
