"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Users, Stethoscope, Award } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

const defaultStats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 10000, suffix: "+", label: "Happy Patients" },
  { value: 8, suffix: "+", label: "Treatments" },
  { value: 100, suffix: "%", label: "Dedication" },
];

const styles = [
  { icon: Clock, bg: "bg-[hsl(28_95%_94%)]", iconBg: "bg-[hsl(28_90%_82%)]", iconColor: "text-[hsl(22_85%_38%)]", text: "text-[hsl(22_80%_28%)]", border: "border-[hsl(28_85%_78%)]" },
  { icon: Users, bg: "bg-[hsl(200_90%_93%)]", iconBg: "bg-[hsl(200_80%_80%)]", iconColor: "text-[hsl(205_80%_32%)]", text: "text-[hsl(205_75%_24%)]", border: "border-[hsl(200_75%_75%)]" },
  { icon: Stethoscope, bg: "bg-[hsl(265_75%_94%)]", iconBg: "bg-[hsl(265_65%_82%)]", iconColor: "text-[hsl(265_55%_42%)]", text: "text-[hsl(265_55%_30%)]", border: "border-[hsl(265_65%_80%)]" },
  { icon: Award, bg: "bg-[hsl(145_60%_93%)]", iconBg: "bg-[hsl(145_50%_78%)]", iconColor: "text-[hsl(150_70%_26%)]", text: "text-[hsl(150_65%_20%)]", border: "border-[hsl(145_50%_72%)]" },
];

const parseStat = (raw: string | undefined, fallback: { value: number; suffix: string; label: string }) => {
  if (!raw) return fallback;
  const parts = raw.split("|").map(p => p.trim());
  const value = parseInt((parts[0] || "").replace(/\D/g, ""), 10);
  return {
    value: Number.isFinite(value) ? value : fallback.value,
    suffix: parts[1] ?? fallback.suffix,
    label: parts[2] || fallback.label,
  };
};


const formatNumber = (n: number) => {
  if (n >= 1000) return (n / 1000).toFixed(0) + ",000";
  return n.toString();
};

const Counter = ({ target, suffix, className }: { target: number; suffix: string; className?: string }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000, steps = 60, increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref} className={className}>{formatNumber(count)}{suffix}</span>;
};

const CounterSection = () => {
  const { settings } = useSiteSettings();
  const stats = defaultStats.map((d, i) => {
    const parsed = parseStat(settings[`home_stat${i + 1}`], d);
    return { ...parsed, ...styles[i] };
  });
  return (
    <section className="section-alt py-12 sm:py-16">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map((s, i) => (

            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`${s.bg} border ${s.border} rounded-2xl p-5 sm:p-6 shadow-card hover:shadow-primary hover:-translate-y-1 transition-all group`}
            >
              <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                <s.icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <Counter target={s.value} suffix={s.suffix} className={`block text-3xl sm:text-4xl font-bold font-display ${s.text}`} />
              <p className={`text-xs sm:text-sm font-medium mt-1 ${s.text} opacity-80`}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
