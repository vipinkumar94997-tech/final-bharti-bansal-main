"use client";

import { Clock, ArrowRight } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { useState } from "react";
import AppointmentDialog from "./AppointmentDialog";
import { useBookingAuth } from "@/hooks/use-booking-auth";

const TopRibbon = () => {
  const { settings, loading } = useSiteSettings();
  const [open, setOpen] = useState(false);
  const { requireBookingAuth } = useBookingAuth();

  if (loading) return null;
  if ((settings.ribbon_enabled ?? "true").toLowerCase() === "false") return null;

  const daysPrimary = settings.ribbon_days_primary || "Monday to Saturday";
  const timeMorning = settings.ribbon_time_morning || "10:00 AM to 3:00 PM";
  const timeEvening = settings.ribbon_time_evening || "5:00 PM to 7:00 PM";
  const sundayText = settings.ribbon_sunday || "Sunday 10:00 AM to 3:00 PM";
  const offDay = settings.ribbon_off_day || "Thursday Clinic Off";
  const ctaLabel = settings.ribbon_cta_label || "Book";

  const externalUrl = (settings.booking_url || "").trim();
  const phone = settings.whatsapp || "918881843961";
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent("Hi, I want to book an appointment with Dr. Bharti Bansal.")}`;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    requireBookingAuth(() => {
      if (externalUrl) window.open(externalUrl, "_blank", "noopener,noreferrer");
      else if (phone) window.open(waUrl, "_blank", "noopener,noreferrer");
      else setOpen(true);
    });
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-8 ribbon-gradient text-white shadow-sm">
        <div className="container mx-auto h-full flex items-center justify-center gap-3 px-3 relative">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium tracking-wide whitespace-nowrap overflow-hidden">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{daysPrimary}</span>
            <strong className="font-bold">{timeMorning}</strong>
            <span className="hidden sm:inline">&amp;</span>
            <strong className="font-bold">{timeEvening}</strong>
            <span className="opacity-60 mx-0.5">/</span>
            <span>{sundayText}</span>
            <span className="opacity-60 mx-0.5">/</span>
            <span>{offDay}</span>
          </div>
          <a
            href={externalUrl || waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="absolute right-3 inline-flex items-center gap-1 bg-white/95 hover:bg-white text-[hsl(22_85%_38%)] text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm transition-all hover:gap-1.5 shrink-0"
          >
            {ctaLabel} <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
      {!externalUrl && !phone && <AppointmentDialog open={open} onOpenChange={setOpen} />}
    </>
  );
};

export default TopRibbon;
