
# Phased Execution Plan

Aap har phase ke baad "continue" bolo, main next phase karunga. Total 5 phases.

---

## Phase 1 — Security Fixes (DB migrations)

Scanner ne 5 warnings diye. Ye fix karunga:

- **RLS Policy Always True (2 tables)** — INSERT/UPDATE/DELETE policies jo `USING (true)` use kar rahe hain, unhe `has_role(auth.uid(), 'admin')` se scope karunga taaki sirf admin write kar sake.
- **Public Bucket Listing** — `uploads` bucket ki broad SELECT policy tighten karunga: files publicly readable rahengi (URL se), but bulk listing block hogi.
- **SECURITY DEFINER function executable by anon/authenticated** — `has_role` function se `EXECUTE` revoke karunga sabse, sirf `service_role` + internal RLS use ke liye rakhunga.

**Risk:** Agar admin panel me koi write flow galat identify hua to break ho sakta hai. Migration approve karne se pehle main scan karke sab writing paths identify karunga.

---

## Phase 2 — Terms & Conditions Structured Content

`site_settings.terms_content` me proper markdown likhunga jo `LegalPage` ka renderer already support karta hai:

- Sections: Acceptance, Services, Appointment Booking, Payment, WhatsApp/Communication, Medical Disclaimer, Cancellation, Privacy Reference, Limitation of Liability, Governing Law, Contact
- Har section me bullet points (`- item`) — LegalPage ka renderer inhe styled bullets me convert karta hai
- Bilingual/clinic-specific: Agra jurisdiction, +91 88818 43961 references

Preview: `/terms` route pe automatically update ho jayega.

---

## Phase 3 — FAQ Keyword Mapping

Do parts:

1. **Schema**: `faqs` table me `keywords` (text[]) column add karunga
2. **Admin UI** (`AdminFAQs`): Comma-separated keywords input add karunga, save/edit flow me
3. **Homepage FAQ**: Keywords as small pills below each answer (SEO signal + user clarity)
4. **JSON-LD**: FAQPage schema me keywords include (already exists, will enhance)
5. **Seed suggestion**: Existing FAQs ke liye main default keyword mapping suggest karunga (e.g. "migraine" FAQ → `migraine treatment agra, headache doctor, migraine specialist`)

---

## Phase 4 — City-Wise Local SEO Pages Content

`LocationPageTemplate` me code-level content sections add karunga jo har location page pe render honge (DB rows khaali ho ya bhare):

- **"Why {area} patients choose Dr. Bharti Bansal"** — 4 trust bullets (experience, tech, accessibility, timings)
- **"Common neurological problems in {area}"** — mini FAQ-style expandable list linking to treatments
- **"How to reach the clinic from {area}"** — landmark + distance + parking note
- **"Insurance & payment accepted"** — brief block
- **Enhanced FAQs**: 4 → 8 questions with more long-tail keywords (fees, insurance, emergency, hindi consultation, wheelchair access, home visit)
- **Related treatments grid**: Top 6 treatments as internal links

Ye purely template code hai — sab 20+ location pages ek saath enrich ho jayenge.

---

## Phase 5 — E-E-A-T + SEO Polish

SEO scan complete hone ke baad us report ke basis pe:

- **Experience**: Doctor bio me year-wise experience timeline
- **Expertise**: Qualifications section me MD/DM/fellowships prominent
- **Authoritativeness**: Publications/media mentions section (if user provides)
- **Trustworthiness**: Reviews count, verified patient badges, medical council registration number display
- SEO findings jo scanner surface kare unhe fix
- Meta descriptions, canonicals, JSON-LD gaps

---

## Order & Approval

Har phase ke baad main ruk jaunga. Aap "continue" ya "next" bolo → agla phase.

Agar kisi phase ko skip/reorder karna hai to naam bolo (e.g. "phase 3 pehle karo").

**Ready. "Continue" bolo to Phase 1 (Security) start karta hoon.**
