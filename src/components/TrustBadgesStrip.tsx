import { GraduationCap, Award, Users, Star, ShieldCheck, Stethoscope } from "lucide-react";

const badges = [
  { icon: GraduationCap, text: "MD Neurology" },
  { icon: Award, text: "15+ Years Experience" },
  { icon: Users, text: "10,000+ Patients Treated" },
  { icon: Star, text: "Google Rating 4.9" },
  { icon: ShieldCheck, text: "Practo Verified" },
  { icon: Stethoscope, text: "Board Certified Neurologist" },
];

const TrustBadgesStrip = () => {
  const items = [...badges, ...badges];
  return (
    <section className="relative bg-gradient-to-r from-primary/95 via-primary to-primary-dark py-3 overflow-hidden border-y border-primary-foreground/10">
      <div className="flex overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap items-center gap-10 pr-10">
          {items.map((b, i) => (
            <div key={i} className="inline-flex items-center gap-2 text-primary-foreground/95 text-sm font-medium">
              <b.icon className="w-4 h-4 shrink-0 text-gold" />
              <span>{b.text}</span>
              <span className="text-primary-foreground/40 ml-10">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadgesStrip;
