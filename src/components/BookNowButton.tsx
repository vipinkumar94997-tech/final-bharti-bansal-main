"use client";

import { CalendarCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import AppointmentDialog from "./AppointmentDialog";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { useBookingAuth } from "@/hooks/use-booking-auth";

const BookNowButton = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { settings } = useSiteSettings();
  const { requireBookingAuth } = useBookingAuth();
  const externalUrl = (settings.booking_url || "").trim();
  const useExternal = externalUrl.length > 0;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!requireBookingAuth(() => {
      if (useExternal) window.open(externalUrl, "_blank", "noopener,noreferrer");
      else setOpen(true);
    })) return;
  };

  return (
    <>
      {/* Desktop */}
      <motion.button
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="hidden md:flex group fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground rounded-l-full shadow-[0_8px_24px_-4px_hsl(var(--primary)/0.5)] hover:shadow-[0_15px_40px_-5px_hsl(var(--primary)/0.7)] transition-shadow overflow-hidden"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out" />
        <motion.div
          animate={{ width: hovered ? "auto" : 0, opacity: hovered ? 1 : 0, paddingLeft: hovered ? 20 : 0 }}
          transition={{ duration: 0.3 }}
          className="whitespace-nowrap overflow-hidden flex flex-col items-start relative z-10"
        >
          <span className="text-xs font-bold leading-tight">Book</span>
          <span className="text-xs font-bold leading-tight">Appointment</span>
        </motion.div>
        <div className="w-12 h-12 flex items-center justify-center shrink-0 relative z-10">
          <CalendarCheck className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </div>
      </motion.button>

      {/* Mobile */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <button
          onClick={handleClick}
          className="group relative flex items-center justify-center gap-2 w-full max-w-xs mx-auto bg-gradient-to-r from-primary via-primary to-primary/80 text-primary-foreground py-3 rounded-full text-sm font-semibold shadow-[0_8px_20px_-4px_hsl(var(--primary)/0.5)] active:scale-[0.97] transition-all overflow-hidden"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
          <CalendarCheck className="w-4 h-4 relative z-10" />
          <span className="relative z-10">Book Appointment</span>
        </button>
      </motion.div>

      {!useExternal && <AppointmentDialog open={open} onOpenChange={setOpen} />}
    </>
  );
};

export default BookNowButton;
