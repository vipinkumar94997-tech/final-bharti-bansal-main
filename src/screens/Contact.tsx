"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import { Phone, Mail, MapPin, Clock, Send, Sparkles, User, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSiteSettings } from "@/hooks/use-site-settings";
import AppointmentDialog from "@/components/AppointmentDialog";
import { useSEO } from "@/hooks/useSEO";

const Contact = () => {
  const { toast } = useToast();
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [website, setWebsite] = useState(""); // honeypot — must stay empty
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");


  useSEO({
    title: "Contact Dr. Bharti Bansal Neuro Clinic in Agra",
    description: "Visit, call or message Dr. Bharti Bansal Neuro Clinic in Agra. Phone, WhatsApp, clinic address, hours and contact form for appointments.",
    path: "/contact",
    keywords: "Dr Bharti Bansal contact, neurologist Agra phone, clinic address Agra",
  });

  const phone = settings.phone || "+91-888 1843 961";
  const email = settings.email || "info@drbhartibansalneuroclinic.com";
  const address = settings.address || "Opposite Dr Kamlesh Tandon Nursing Home, 1/177-A, Bagh Farzana Rd, Hariparwat, Delhi Gate, Agra";
  const whatsappNo = settings.whatsapp || "918881843961";

  const validatePhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length !== 10) {
      setPhoneError("Phone number must be exactly 10 digits");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(form.phone)) return;
    
    setSubmitting(true);
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "contact",
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website, // honeypot
        }),
      });
      if (!response.ok) throw new Error("Contact submission failed");
      toast({ title: "Message Sent!", description: "We will get back to you soon." });
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    }
    setSubmitting(false);
  };

  const contactItems = [
    { icon: Phone, label: "Phone", value: phone, href: `https://wa.me/${whatsappNo}` },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: MapPin, label: "Address", value: address },
    { icon: Clock, label: "Hours", value: "Mon - Sat: 10:00 AM – 3:00 PM & 5:00 PM – 7:00 PM" },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            We're Here to Help
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">Contact Us</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} className="text-primary-foreground/70 mt-3 max-w-xl mx-auto">
            Take the first step towards better neurological health.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
              <h2 className="text-2xl font-bold">Book a Consultation</h2>
              <p className="text-muted-foreground">Take the first step towards better neurological health.</p>
              <div className="space-y-4">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-4 bg-accent rounded-xl p-4">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setAppointmentOpen(true)}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors shadow-primary mt-2"
              >
                Book Appointment Online
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:self-start">
              <form onSubmit={handleSubmit} className="relative bg-card rounded-2xl shadow-elevated border border-border overflow-hidden max-w-md mx-auto lg:mx-0">
                {/* Honeypot — hidden from real users, bots will fill it */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
                  aria-hidden="true"
                />
                {/* Compact header band */}

                <div className="relative bg-gradient-to-br from-primary via-[hsl(187_70%_42%)] to-primary-dark px-5 py-4 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-[0.15]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-primary-glow/30 blur-2xl" />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-primary-foreground leading-tight">Send us a Message</h3>
                      <p className="text-primary-foreground/80 text-xs mt-0.5">We'll respond shortly.</p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 text-primary-foreground rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
                      <Sparkles className="w-3 h-3" /> Quick
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <label htmlFor="contact-name" className="text-[11px] font-semibold uppercase tracking-wider text-foreground/70 mb-1 block">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          const onlyLetters = e.target.value.replace(/[^\p{L}\p{M}\s.'-]/gu, "").slice(0, 60);
                          setForm({ ...form, name: onlyLetters });
                        }}
                        pattern="[A-Za-z\u0900-\u097F\s.'-]+"
                        title="Only letters and spaces allowed"
                        placeholder="John Doe"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="text-[11px] font-semibold uppercase tracking-wider text-foreground/70 mb-1 block">Phone Number</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="w-3.5 h-3.5" /> +91
                      </span>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setForm({ ...form, phone: digits });
                          if (phoneError) validatePhone(digits);
                        }}
                        onBlur={() => validatePhone(form.phone)}
                        maxLength={10}
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={phoneError ? "contact-phone-error" : undefined}
                        placeholder="98765 43210"
                        className={`w-full pl-[3.75rem] pr-3 py-2.5 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all ${phoneError ? "border-destructive" : "border-input focus:border-primary"}`}
                      />
                    </div>
                    {phoneError && <p id="contact-phone-error" className="text-[11px] text-destructive mt-1">{phoneError}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-[11px] font-semibold uppercase tracking-wider text-foreground/70 mb-1 block">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input id="contact-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="text-[11px] font-semibold uppercase tracking-wider text-foreground/70 mb-1 block">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <textarea id="contact-message" required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help you?" className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none transition-all" />
                    </div>
                  </div>
                  <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-primary-foreground px-5 py-2.5 text-sm rounded-lg font-semibold hover:shadow-primary hover:-translate-y-0.5 transition-all shadow-primary disabled:opacity-60 disabled:translate-y-0 group">
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> {submitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          <div className="mt-12 rounded-xl overflow-hidden shadow-card border border-border h-64 sm:h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.595017457856!2d77.99572567591794!3d27.20046254766458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974774191fceb57%3A0x18c5ce0f29ea0a54!2sDr.%20Bharti%20Bansal!5e0!3m2!1sen!2sin!4v1773129922406!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dr. Bharti Bansal Clinic Location"
            />
          </div>
        </div>
      </section>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default Contact;
