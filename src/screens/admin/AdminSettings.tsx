"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Save, Globe, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Link2, MessageSquare, Loader2, FileText } from "lucide-react";

const defaultSettings = [
  { key: "clinic_name", label: "Clinic Name", icon: Globe, group: "general", type: "input" },
  { key: "phone", label: "Phone Number", icon: Phone, group: "contact", type: "input" },
  { key: "whatsapp", label: "WhatsApp Number", icon: Phone, group: "contact", type: "input" },
  { key: "email", label: "Email", icon: Mail, group: "contact", type: "input" },
  { key: "address", label: "Address", icon: MapPin, group: "contact", type: "input" },
  { key: "google_maps_url", label: "Google Maps Embed URL", icon: MapPin, group: "contact", type: "input" },
  { key: "facebook_url", label: "Facebook URL", icon: Facebook, group: "social", type: "input" },
  { key: "instagram_url", label: "Instagram URL", icon: Instagram, group: "social", type: "input" },
  { key: "youtube_url", label: "YouTube URL", icon: Youtube, group: "social", type: "input" },
  { key: "booking_url", label: "External Book Appointment URL", icon: Link2, group: "booking", type: "input", placeholder: "https://... (leave empty to use built-in popup form)" },
  { key: "ribbon_enabled", label: "Show Top Ribbon (true / false)", icon: Globe, group: "ribbon", type: "input", placeholder: "true" },
  { key: "ribbon_days_primary", label: "Primary Days", icon: Globe, group: "ribbon", type: "input", placeholder: "Monday to Saturday" },
  { key: "ribbon_time_morning", label: "Morning Timing", icon: Globe, group: "ribbon", type: "input", placeholder: "10:00 AM to 3:00 PM" },
  { key: "ribbon_time_evening", label: "Evening Timing", icon: Globe, group: "ribbon", type: "input", placeholder: "5:00 PM to 7:00 PM" },
  { key: "ribbon_sunday", label: "Sunday Timing", icon: Globe, group: "ribbon", type: "input", placeholder: "Sunday 10:00 AM to 3:00 PM" },
  { key: "ribbon_off_day", label: "Clinic Off Day", icon: Globe, group: "ribbon", type: "input", placeholder: "Thursday Clinic Off" },
  { key: "ribbon_cta_label", label: "Ribbon Button Label", icon: Globe, group: "ribbon", type: "input", placeholder: "Book" },
  { key: "privacy_policy_content", label: "Privacy Policy Content (Markdown)", icon: FileText, group: "legal", type: "textarea", placeholder: "# Privacy Policy\n\n## Section..." },
  { key: "terms_content", label: "Terms & Conditions Content (Markdown)", icon: FileText, group: "legal", type: "textarea", placeholder: "# Terms & Conditions\n\n..." },
  { 
    key: "msg_confirmed", 
    label: "Appointment Confirmed Message", 
    icon: MessageSquare, 
    group: "messages", 
    type: "textarea",
    placeholder: "Use {name} for patient name, {date} for appointment date"
  },
  { 
    key: "msg_cancelled", 
    label: "Appointment Cancelled Message", 
    icon: MessageSquare, 
    group: "messages", 
    type: "textarea",
    placeholder: "Use {name} for patient name, {date} for appointment date"
  },
  // About page fields
  { key: "about_title", label: "Hero Title", icon: Globe, group: "about", type: "input", placeholder: "Dr. Bharti Bansal" },
  { key: "about_subtitle", label: "Hero Subtitle", icon: Globe, group: "about", type: "input", placeholder: "One of the most trusted neurologists..." },
  { key: "about_heading", label: "Section Heading", icon: Globe, group: "about", type: "input", placeholder: "Neurological Care with Compassion" },
  { key: "about_para1", label: "Paragraph 1", icon: Globe, group: "about", type: "textarea", placeholder: "About doctor description..." },
  { key: "about_para2", label: "Paragraph 2", icon: Globe, group: "about", type: "textarea", placeholder: "More details about the clinic..." },
  // Home page stats (format: value|suffix|label e.g. "15|+|Years Experience")
  { key: "home_stat1", label: "Home Stat 1 (value|suffix|label)", icon: Globe, group: "home", type: "input", placeholder: "15|+|Years Experience" },
  { key: "home_stat2", label: "Home Stat 2 (value|suffix|label)", icon: Globe, group: "home", type: "input", placeholder: "10000|+|Happy Patients" },
  { key: "home_stat3", label: "Home Stat 3 (value|suffix|label)", icon: Globe, group: "home", type: "input", placeholder: "8|+|Treatments" },
  { key: "home_stat4", label: "Home Stat 4 (value|suffix|label)", icon: Globe, group: "home", type: "input", placeholder: "100|%|Dedication" },
  // About page stats
  { key: "about_stat1", label: "About Stat 1", icon: Globe, group: "about", type: "input", placeholder: "15+ Years Experience" },
  { key: "about_stat2", label: "About Stat 2", icon: Globe, group: "about", type: "input", placeholder: "10,000+ Patients" },
  { key: "about_stat3", label: "About Stat 3", icon: Globe, group: "about", type: "input", placeholder: "Expert Diagnosis" },
  { key: "about_stat4", label: "About Stat 4", icon: Globe, group: "about", type: "input", placeholder: "Compassionate Care" },

  // Footer credit
  { key: "credit_text", label: "Footer Credit Text", icon: Globe, group: "footer", type: "input", placeholder: "TechnoStart Technologies Pvt Ltd" },
  { key: "credit_url", label: "Footer Credit URL", icon: Link2, group: "footer", type: "input", placeholder: "https://technosters.com" },
];

const defaultMessages: Record<string, string> = {
  msg_confirmed: `Dear {name},\n\nYour appointment has been confirmed for {date} at Dr. Bharti Bansal Neuro Clinic.\n\nPlease arrive 10 minutes before your scheduled time.\n\nFor any queries, feel free to contact us.\n\nThank you!\nDr. Bharti Bansal Neuro Clinic`,
  msg_cancelled: `Dear {name},\n\nWe regret to inform you that your appointment scheduled for {date} at Dr. Bharti Bansal Neuro Clinic has been cancelled.\n\nPlease contact us to reschedule at your convenience.\n\nThank you for your understanding.\nDr. Bharti Bansal Neuro Clinic`,
};

const AdminSettings = () => {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data, error } = await dataClient.from("site_settings").select("*");
      if (error) {
        toast.error("Failed to load settings");
        setLoading(false);
        return;
      }
      const map: Record<string, string> = {};
      if (data) {
        data.forEach((s) => { map[s.key] = s.value; });
      }
      // Set default messages if not already set
      for (const [key, val] of Object.entries(defaultMessages)) {
        if (!map[key]) map[key] = val;
      }
      setSettings(map);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    const phone = (settings.phone || "").trim();
    const whatsapp = (settings.whatsapp || "").trim();
    const email = (settings.email || "").trim();
    const phoneRe = /^[0-9]{10}$/;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (phone && !phoneRe.test(phone)) {
      toast.error("Phone number must be exactly 10 digits (numbers only).");
      return;
    }
    if (whatsapp && !phoneRe.test(whatsapp)) {
      toast.error("WhatsApp number must be exactly 10 digits (numbers only).");
      return;
    }
    if (email && !emailRe.test(email)) {
      toast.error("Please enter a valid email address (e.g. name@example.com).");
      return;
    }

    setSaving(true);
    try {
      const upsertData = defaultSettings.map(s => ({
        key: s.key,
        value: settings[s.key] || "",
      }));
      
      const { error } = await dataClient
        .from("site_settings")
        .upsert(upsertData, { onConflict: "key" });
      
      if (error) {
        console.error("Save error:", error);
        toast.error("Failed to save settings. Please try again.");
      } else {
        toast.success("Settings saved successfully!");
      }
    } catch (err) {
      console.error("Save exception:", err);
      toast.error("An error occurred while saving.");
    }
    setSaving(false);
  };

  const handleChange = (key: string, raw: string) => {
    let value = raw;
    if (key === "phone" || key === "whatsapp") {
      value = raw.replace(/\D/g, "").slice(0, 10);
    } else if (key === "clinic_name") {
      value = raw.replace(/[^A-Za-z\s.'&-]/g, "").slice(0, 100);
    }
    setSettings({ ...settings, [key]: value });
  };


  const renderGroup = (groupName: string, title: string, description?: string) => {
    const groupSettings = defaultSettings.filter(s => s.group === groupName);
    if (groupSettings.length === 0) return null;
    return (
      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-lg border-b border-border pb-2">{title}</h3>
          {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        </div>
        {groupSettings.map((s) => (
          <div key={s.key}>
            <Label className="flex items-center gap-2 mb-1">
              <s.icon className="w-4 h-4 text-muted-foreground" />
              {s.label}
            </Label>
            {s.type === "textarea" ? (
              <Textarea
                value={settings[s.key] || ""}
                onChange={(e) => setSettings({ ...settings, [s.key]: e.target.value })}
                placeholder={s.placeholder || `Enter ${s.label.toLowerCase()}`}
                rows={s.key.includes("_content") ? 18 : 5}
                className="font-mono text-sm"
              />
            ) : (
              <Input
                type={s.key === "email" ? "email" : (s.key === "phone" || s.key === "whatsapp") ? "tel" : "text"}
                inputMode={(s.key === "phone" || s.key === "whatsapp") ? "numeric" : undefined}
                maxLength={(s.key === "phone" || s.key === "whatsapp") ? 10 : undefined}
                value={settings[s.key] || ""}
                onChange={(e) => handleChange(s.key, e.target.value)}
                placeholder={s.placeholder || `Enter ${s.label.toLowerCase()}`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Site Settings</h1>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>

      <div className="max-w-3xl space-y-6">
        {renderGroup("general", "General")}
        {renderGroup("contact", "Contact Information")}
        {renderGroup("social", "Social Media Links")}
        {renderGroup("booking", "Book Appointment Button", "Add an external booking URL (Google Form, Practo, etc.). If filled, the Book Appointment button opens this URL in a new tab. Leave empty to use the built-in popup form.")}
        {renderGroup("ribbon", "Top Ribbon", "Edit the timing strip and CTA shown at the very top of the site. Set Show Top Ribbon to 'false' to hide it.")}
        {renderGroup("home", "Home Page Counters", "Edit the 4 stat counters shown on the homepage. Format: value|suffix|label (e.g. 15|+|Years Experience). The value must be a number for the counting animation.")}
        {renderGroup("about", "About Page Content", "Edit the About page hero, content paragraphs, and stats shown on the website.")}
        {renderGroup("legal", "Legal Pages Content", "Privacy Policy and Terms content shown on /privacy-policy and /terms. Supports basic markdown (#, ##, ###, -, **bold**, [link](url)). Required for WhatsApp Business API approval.")}
        {renderGroup("messages", "Appointment Message Templates", "These messages will be sent via WhatsApp when you confirm or cancel an appointment. Use {name} and {date} as placeholders.")}
      </div>
    </div>
  );
};

export default AdminSettings;
