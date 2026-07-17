import OptimizedImage from "@/components/OptimizedImage";

import { Award, GraduationCap, Stethoscope, Users, CheckCircle2 } from "lucide-react";
import doctorImg from "@/assets/doctor.webp";

const qualifications = [
  "MD (Neurology)",
  "MBBS — Distinction",
  "Fellowship — Stroke & Epilepsy",
  "Member, Indian Academy of Neurology",
];

const expertise = [
  "Headache & Migraine",
  "Stroke Prevention & Recovery",
  "Epilepsy & Seizures",
  "Parkinson's Disease",
  "Memory & Dementia",
  "Nerve Disorders",
  "Vertigo & Dizziness",
  "Back & Neck Pain",
];

const DoctorAboutBlock = ({ areaName }: { areaName?: string }) => {
  return (
    <section className="section-padding">
      <div className="container mx-auto grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-2 relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-elevated border-4 border-primary/15 aspect-[4/5] max-w-sm mx-auto">
            <OptimizedImage
              src={doctorImg}
              alt={`Dr. Bharti Bansal — Best Neurologist${areaName ? ` near ${areaName}` : " in Agra"}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 bg-background/95 backdrop-blur rounded-full px-3 py-1 text-xs font-semibold text-primary shadow-card">
              15+ Years Experience
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">About The Doctor</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-3">Dr. Bharti Bansal — Senior Neurologist</h2>
          <p className="text-muted-foreground leading-relaxed mb-5">
            Dr. Bharti Bansal is a distinguished neurologist based in Agra with over 15 years of clinical experience and 10,000+ patients treated. She specialises in the diagnosis and management of complex brain and nerve disorders, combining modern diagnostic tools with a calm, patient-first approach.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Qualifications</h3>
              </div>
              <ul className="space-y-2">
                {qualifications.map((q) => (
                  <li key={q} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <Stethoscope className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Areas of Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {expertise.map((e) => (
                  <span key={e} className="text-xs bg-accent text-primary border border-primary/15 px-2.5 py-1 rounded-full font-medium">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Users, label: "10,000+", sub: "Patients" },
              { icon: Award, label: "15+ Yrs", sub: "Experience" },
              { icon: Stethoscope, label: "4.9★", sub: "Google Rated" },
            ].map((s) => (
              <div key={s.sub} className="bg-accent/50 rounded-xl p-3 text-center border border-primary/10">
                <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="text-sm font-bold text-primary">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorAboutBlock;
