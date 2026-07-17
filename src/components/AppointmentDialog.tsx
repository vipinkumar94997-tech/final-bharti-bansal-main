"use client";

import { useEffect, useState } from "react";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CalendarCheck, User, Phone, MessageSquare, CheckCircle, Loader2, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "sonner";
import { useBookingAuth } from "@/hooks/use-booking-auth";

const steps = [
  { label: "Info", icon: User },
  { label: "Date", icon: CalendarCheck },
  { label: "Message", icon: MessageSquare },
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AppointmentDialog = ({ open, onOpenChange }: Props) => {
  const { user, loading, requireBookingAuth } = useBookingAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    whatsapp_no: "",
    preferred_date: undefined as Date | undefined,
    message: "",
  });
  const [website, setWebsite] = useState(""); // honeypot

  useEffect(() => {
    if (open && !loading && !user) {
      onOpenChange(false);
      requireBookingAuth();
    }
  }, [loading, open, onOpenChange, requireBookingAuth, user]);

  const reset = () => {
    setStep(0);
    setDone(false);
    setForm({ name: "", whatsapp_no: "", preferred_date: undefined, message: "" });
    setWebsite("");
  };


  const handleClose = (v: boolean) => {
    if (!v) reset();
    onOpenChange(v);
  };

  const getCleanNumber = (val: string) => val.replace(/\D/g, "").slice(-10);

  const canNext = () => {
    if (step === 0) return form.name.trim().length > 1 && /^[0-9]{10}$/.test(getCleanNumber(form.whatsapp_no));
    if (step === 1) return !!form.preferred_date;
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, whatsapp_no: raw });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "appointment",
          name: form.name.trim(),
          whatsapp_no: `+91-${form.whatsapp_no}`,
          preferred_date: form.preferred_date ? format(form.preferred_date, "yyyy-MM-dd") : "",
          message: form.message.trim(),
          website, // honeypot
        }),
      });
      if (!response.ok) throw new Error("Appointment submission failed");
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="max-w-md p-0 overflow-hidden"
        accessibleDescription="Enter your contact details, choose a preferred date, and optionally add a message to request an appointment."
      >
        <VisuallyHidden.Root>
          <DialogTitle>Book Appointment</DialogTitle>
        </VisuallyHidden.Root>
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

        {/* Abstract Header Design */}
        <div className="relative h-24 overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary-glow/30 blur-md" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-primary-foreground/10 blur-sm" />
          <div className="absolute top-4 right-12 w-16 h-16 rounded-full border-2 border-primary-foreground/15" />
          <div className="absolute bottom-2 right-1/3 w-10 h-10 rounded-full bg-primary-foreground/5" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <CalendarCheck className="w-7 h-7 text-primary-foreground mb-1" />
            <p className="text-primary-foreground font-heading font-bold text-base">Book Appointment</p>
          </div>
        </div>

        {!done ? (
          <div className="px-5 pb-5 pt-3">
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-1 mb-5">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center gap-1">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                      i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {i < step ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <span className={cn("text-xs font-medium hidden sm:inline", i <= step ? "text-primary" : "text-muted-foreground")}>{s.label}</span>
                    {i < steps.length - 1 && <div className={cn("w-6 sm:w-8 h-0.5 rounded mx-1", i < step ? "bg-primary" : "bg-muted")} />}
                  </div>
                );
              })}
            </div>

            {/* Step 0: Name & WhatsApp */}
            {step === 0 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="appointment-name" className="text-xs font-semibold mb-1 block text-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      id="appointment-name"
                      type="text"
                      value={form.name}
                      onChange={e => {
                        const onlyLetters = e.target.value.replace(/[^\p{L}\p{M}\s.'-]/gu, "").slice(0, 60);
                        setForm({ ...form, name: onlyLetters });
                      }}
                      placeholder="Enter your name (letters only)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="appointment-whatsapp" className="text-xs font-semibold mb-1 block text-foreground">WhatsApp Number</label>
                  <div className="relative flex">
                    <div className="flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-lg text-sm font-medium text-muted-foreground select-none">
                      +91
                    </div>
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="appointment-whatsapp"
                        type="tel"
                        value={form.whatsapp_no}
                        onChange={handlePhoneChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        aria-invalid={form.whatsapp_no.length > 0 && form.whatsapp_no.length < 10}
                        aria-describedby={form.whatsapp_no.length > 0 && form.whatsapp_no.length < 10 ? "appointment-whatsapp-error" : undefined}
                        className="w-full pl-9 pr-3 py-2.5 rounded-r-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none"
                      />
                    </div>
                  </div>
                  {form.whatsapp_no.length > 0 && form.whatsapp_no.length < 10 && (
                    <p id="appointment-whatsapp-error" className="text-xs text-destructive mt-1">Please enter a valid 10-digit mobile number</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 1: Date */}
            {step === 1 && (
              <div className="space-y-3">
                <label htmlFor="appointment-date" className="text-xs font-semibold block text-foreground">Preferred Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button id="appointment-date" type="button" className={cn(
                      "w-full flex items-center gap-2 px-4 py-2.5 rounded-lg border border-input bg-background text-sm text-left",
                      !form.preferred_date && "text-muted-foreground"
                    )}>
                      <CalendarCheck className="w-4 h-4" />
                      {form.preferred_date ? format(form.preferred_date, "PPP") : "Select a date"}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="center">
                    <Calendar
                      mode="single"
                      selected={form.preferred_date}
                      onSelect={(d) => setForm({ ...form, preferred_date: d })}
                      disabled={(d) => d < new Date()}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            {/* Step 2: Message */}
            {step === 2 && (
              <div className="space-y-3">
                <label htmlFor="appointment-message" className="text-xs font-semibold block text-foreground">Message (optional)</label>
                <textarea
                  id="appointment-message"
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  placeholder="Describe your concern..."
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none resize-none"
                />
              </div>
            )}

            {/* Nav buttons */}
            <div className="flex gap-3 mt-5">
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="flex-1 py-2.5 rounded-full border border-border text-sm font-semibold hover:bg-accent transition-colors">
                  Back
                </button>
              )}
              {step < 2 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canNext()}
                  className="flex-1 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-50 hover:bg-primary-dark transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !canNext()}
                  className="flex-1 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-50 hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarCheck className="w-4 h-4" />}
                  Book Appointment
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="px-5 pb-6 pt-4 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="font-heading font-bold text-lg">Appointment Request Received!</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thank you for booking with us. Our team will contact you within <span className="font-semibold text-foreground">72 hours</span> to confirm your appointment.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-left">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <span className="font-semibold">For urgent or emergency cases:</span> Please call us directly at{" "}
                  <a href="tel:+918881843961" className="font-bold underline">+91-888 184 3961</a> or reach us on{" "}
                  <a href="https://wa.me/918881843961" target="_blank" rel="noopener noreferrer" className="font-bold underline">WhatsApp</a> for immediate assistance.
                </p>
              </div>
            </div>
            <button onClick={() => handleClose(false)} className="mt-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
              Done
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentDialog;
