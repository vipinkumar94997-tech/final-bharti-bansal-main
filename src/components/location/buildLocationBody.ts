import { LocationPageData } from "./LocationPageTemplate";

/**
 * Deterministic per-page rich body. Uses the page slug as a seed so every
 * location renders a DIFFERENT combination of intro, H2 order, condition
 * ordering and closing paragraph — while staying factually consistent.
 * Guarantees ~500+ words with headings, subheadings, numbered steps,
 * bullets and bold highlights for AEO + GEO.
 */

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};
const pick = <T,>(arr: T[], seed: number, offset = 0) => arr[(seed + offset) % arr.length];
const rotate = <T,>(arr: T[], seed: number) => {
  const n = arr.length;
  const k = seed % n;
  return [...arr.slice(k), ...arr.slice(0, k)];
};

export const buildLocationBody = (d: LocationPageData): string => {
  const area = d.area_name || d.city.name;
  const city = d.city.name;
  const kw = d.h1_main_keyword;
  const kw2 = d.h2_secondary_keyword || `Neurologist near ${area}`;
  const tertiary = (d.tertiary_keywords || []).filter(Boolean);
  const kwLine = tertiary.length ? tertiary.slice(0, 6).join(", ") : `neurologist in ${area}, brain specialist ${area}, nerve doctor ${city}`;
  const pin = d.pincode ? ` (${d.pincode})` : "";
  const dist = d.distance_from_clinic ? ` — approx ${d.distance_from_clinic} from the clinic` : "";
  const landmark = d.landmark ? ` near ${d.landmark}` : "";
  const seed = hash(`${d.slug}-${city}`);

  const authored = (d.body_content || "").trim();

  const intros = [
    `Residents of **${area}** looking for a **${kw}** trust Dr. Bharti Bansal for accurate diagnosis, honest advice and modern neurology care. With **MD Neurology** credentials and **15+ years** of clinical practice${landmark}${pin}, the clinic is one of the most consulted neuro destinations in ${city}.`,
    `If you have been searching for a *${kw2}*, you are in the right place. Dr. Bharti Bansal treats patients from **${area}** and greater ${city} every week — headache, stroke, epilepsy, Parkinson's, memory loss and nerve pain — all under one roof${dist}.`,
    `Neurological symptoms can be frightening. Families from **${area}**${landmark} choose Dr. Bharti Bansal because every consultation is thorough, explained in plain Hindi & English, and backed by **10,000+ patients** treated over 15+ years.`,
    `From migraine to stroke recovery, patients across **${area}**${pin} rely on Dr. Bharti Bansal — an experienced **MD Neurology** specialist offering same-day appointments${dist} and transparent, insurance-friendly billing.`,
  ];

  const whyReasons = rotate([
    "**Board-certified expertise:** MD Neurology with training in stroke, epilepsy, movement disorders and headache medicine.",
    "**Modern diagnostics:** EEG, NCV/EMG and MRI referrals coordinated in-house for faster answers.",
    "**Bilingual consultations:** Hindi & English — every family member understands the plan.",
    "**Same-day appointments:** Priority WhatsApp booking for local residents.",
    "**Transparent pricing:** Consultation fees shared upfront; no hidden charges.",
    "**Elderly-friendly clinic:** Ground-floor access, attendant support, wheelchair-friendly entry.",
    "**Insurance-ready paperwork:** Prescription, receipt & summary for reimbursement claims.",
  ], seed).slice(0, 5);

  const conditions = rotate([
    "**Headache & migraine** — chronic daily headache, cluster headache, medication-overuse headache.",
    "**Stroke & TIA** — acute care coordination and long-term secondary prevention.",
    "**Epilepsy & seizures** — EEG-guided diagnosis and modern anti-epileptic regimens.",
    "**Parkinson's & movement disorders** — tremor, dystonia, gait imbalance.",
    "**Memory loss & dementia** — cognitive screening and family counselling.",
    "**Vertigo & imbalance** — vestibular assessment and BPPV manoeuvres.",
    "**Neuropathy & nerve pain** — diabetic neuropathy, sciatica, nerve conduction study.",
    "**Sleep disorders** — insomnia, restless legs, sleep-related seizures.",
  ], seed + 3).slice(0, 6);

  const closingAngles = [
    `Whether you are booking for yourself or an elderly parent in **${area}**, our team ensures a smooth experience from first WhatsApp message to the final follow-up.`,
    `Every ${area} patient receives a written diagnosis, medicine plan and a clear follow-up date — no guesswork, no over-prescription.`,
    `Second opinions are welcome. Bring your MRI/CT films, previous prescriptions and current medicines — we'll review them and guide you honestly.`,
    `We treat the person, not just the scan. Expect unhurried listening, plain-language explanations and a realistic recovery roadmap for ${area} families.`,
  ];

  const auto = `
## About ${kw}

${pick(intros, seed)}

### Related searches this page answers
- ${kwLine}

## Why ${area} patients choose Dr. Bharti Bansal

${whyReasons.map((r) => `- ${r}`).join("\n")}

## Conditions we commonly treat for ${area} patients

${conditions.map((c, i) => `${i + 1}. ${c}`).join("\n")}

## How to book from ${area}

1. **Call** +91 88818 43961 during OPD hours.
2. **WhatsApp** the same number — share symptoms, age and any reports.
3. **Confirm slot** — you'll receive directions and pre-visit instructions.
4. **Visit** the clinic${landmark ? landmark : ""} — carry previous prescriptions, MRI/CT films and current medicines.

### Clinic timings
- **Mon – Sat:** 10:00 AM – 3:00 PM & 5:00 PM – 7:00 PM
- **Sunday:** 10:00 AM – 3:00 PM
- **Thursday:** Off

## Frequently asked by ${area} patients

### Is Dr. Bharti Bansal the best neurologist for ${area}?
Dr. Bharti Bansal is consistently rated among the top neurologists serving **${area}** and greater ${city}, based on patient reviews, clinical outcomes and 15+ years of specialist experience.

### How far is the clinic from ${area}?
The clinic is${dist || ` well-connected from ${area}`} and reachable by auto, cab or private vehicle within a short drive.

### Do I need a referral to consult?
No referral is required — direct booking by phone or WhatsApp is accepted.

### Are prescriptions and reports provided in writing?
Yes. Every visit includes a written prescription, diagnosis summary and follow-up plan, useful for insurance reimbursement and future reference.

## Serving ${area}${landmark}${pin}

${pick(closingAngles, seed + 1)} If you are searching for *${kw}*, *${kw2}* or any related query above, we'll help you get the right diagnosis and treatment plan — quickly and affordably.
`.trim();

  return authored ? `${authored}\n\n${auto}` : auto;
};
