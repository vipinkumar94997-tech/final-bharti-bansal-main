"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck, Home, UserCircle, Stethoscope, Image, FileText, Star, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
import AppointmentDialog from "./AppointmentDialog";

const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: UserCircle },
  { name: "Treatments", path: "/treatments", icon: Stethoscope },
  { name: "Videos", path: "/before-after", icon: Image },
  { name: "Gallery", path: "/gallery", icon: Image },
  { name: "Blogs", path: "/blogs", icon: FileText },
  { name: "Reviews", path: "/reviews", icon: Star },
  { name: "Contact", path: "/contact", icon: Phone },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 bg-background ${
        scrolled ? "shadow-card border-b border-border" : "shadow-sm"
      }`}>
        <div className="container mx-auto flex items-center justify-between h-16 md:h-[72px]">
          <Link href="/" className="flex items-center gap-2">
            <OptimizedImage src={logo} alt="Dr. Bharti Bansal Neuro Clinic" width={384} height={101} className="h-9 sm:h-10 md:h-12 w-auto" sizes="160px" />
          </Link>

          {/* Desktop + Tablet */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1 overflow-x-auto scrollbar-thin">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`relative text-xs lg:text-sm font-medium px-2 lg:px-3 py-2 rounded-full transition-all inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap ${
                  pathname === link.path
                    ? "text-primary bg-accent font-semibold"
                    : "text-foreground/70 hover:text-primary hover:bg-accent/50"
                }`}
              >
                <link.icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">{link.name}</span>
                <span className="lg:hidden">{link.name}</span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex shrink-0 ml-1">
            <button
              onClick={() => setAppointmentOpen(true)}
              className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3 lg:px-4 py-2 rounded-full text-[11px] lg:text-xs font-semibold hover:bg-primary-dark transition-colors shadow-primary whitespace-nowrap"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Book Appointment</span>
              <span className="lg:hidden">Book</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b border-border overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`text-sm font-medium py-3 px-4 rounded-xl transition-colors inline-flex items-center gap-2 ${
                      pathname === link.path
                        ? "text-primary bg-accent font-semibold"
                        : "text-foreground/70 hover:bg-accent/50"
                    }`}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.name}
                  </Link>
                ))}
                <button
                  onClick={() => { setIsOpen(false); setAppointmentOpen(true); }}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full text-sm font-semibold mt-3"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Make an Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </>
  );
};

export default Navbar;
