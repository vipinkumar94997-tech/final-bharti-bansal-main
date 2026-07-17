import OptimizedImage from "@/components/OptimizedImage";

import { Link } from "@/lib/router-compat";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter, Linkedin, Home, User, Stethoscope, Image, MessageSquare, FileText, ChevronRight, Clock, Brain, Zap, Activity, Shield, ScrollText } from "lucide-react";
import logo from "@/assets/logo.png";
import { useSiteSettings } from "@/hooks/use-site-settings";
import FooterCityTabs from "@/components/FooterCityTabs";

const Footer = () => {
  const { settings } = useSiteSettings();

  const phone = settings.phone || "+91-888 1843 961";
  const email = settings.email || "info@drbhartibansalneuroclinic.com";
  const address = settings.address || "Opposite Dr Kamlesh Tandon Nursing Home, 1/177-A, Bagh Farzana Rd, Hariparwat, Delhi Gate, Agra";
  const facebookUrl = settings.facebook_url || "https://www.facebook.com/p/Dr-Bharti-Bansal-Neuro-Clinic-61563199981077/";
  const instagramUrl = settings.instagram_url || "#";
  const youtubeUrl = settings.youtube_url || "https://www.youtube.com/watch?v=JxWG7jhVD60";
  const twitterUrl = settings.twitter_url || "";
  const linkedinUrl = settings.linkedin_url || "";
  const whatsappNo = settings.whatsapp || "918881843961";

  const quickLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: User },
    { name: "Treatments", path: "/treatments", icon: Stethoscope },
    { name: "Videos", path: "/before-after", icon: Image },
    { name: "Gallery", path: "/gallery", icon: Image },
    { name: "Blogs", path: "/blogs", icon: FileText },
    { name: "Reviews", path: "/reviews", icon: MessageSquare },
  ];

  const treatmentLinks = [
    { name: "Headache & Migraine", slug: "headache-migraine", icon: Brain },
    { name: "Stroke", slug: "stroke", icon: Activity },
    { name: "Epilepsy", slug: "epilepsy", icon: Zap },
    { name: "Backache", slug: "backache", icon: Stethoscope },
    { name: "Cervical Pain", slug: "cervical-pain", icon: Stethoscope },
    { name: "Nerve Diseases", slug: "nerve-diseases", icon: Activity },
  ];

  return (
    <footer className="bg-foreground text-background/80">
      <div className="container mx-auto py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <OptimizedImage src={logo} alt="Dr. Bharti Bansal" width={384} height={101} className="h-14 w-auto bg-white rounded-lg p-2 shadow-sm" />
            <p className="text-sm leading-relaxed text-background/60">
              Dr. Bharti Bansal, a distinguished neurologist committed to unraveling the complexities of the human brain and enhancing the lives of her patients.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-[#1877F2] hover:scale-110 transition-all" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] hover:scale-110 transition-all" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={youtubeUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-[#FF0000] hover:scale-110 transition-all" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              {twitterUrl && (
                <a href={twitterUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-foreground hover:text-background hover:scale-110 transition-all" aria-label="Twitter / X">
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {linkedinUrl && (
                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-[#0A66C2] hover:scale-110 transition-all" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a href={`https://wa.me/${whatsappNo}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-[#25D366] hover:scale-110 transition-all" aria-label="WhatsApp">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-semibold text-lg text-background mb-5">Quick Links</h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors group">
                    <link.icon className="w-4 h-4 text-primary/70" />
                    {link.name}
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments - each links to its own page */}
          <div>
            <h2 className="font-semibold text-lg text-background mb-5">Treatments</h2>
            <ul className="space-y-3">
              {treatmentLinks.map((t) => (
                <li key={t.slug}>
                  <Link to={`/treatments/${t.slug}`} className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors group">
                    <t.icon className="w-4 h-4 text-primary/70" />
                    {t.name}
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-semibold text-lg text-background mb-5">Contact Us</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`https://wa.me/${whatsappNo}`} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors">{phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`mailto:${email}`} className="text-sm hover:text-primary transition-colors break-all">{email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-sm">{address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Mon – Sat</p>
                  <p>10:00 AM – 3:00 PM</p>
                  <p>5:00 PM – 7:00 PM</p>
                  <p className="text-xs text-background/80 mt-1 font-medium">Thursday (Clinic Off)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Areas Served — city-wise tabs (admin managed) */}
        <FooterCityTabs />

        <div className="border-t border-background/10 mt-8 pt-6 text-sm text-background/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-center md:text-left">© {new Date().getFullYear()} Dr. Bharti Bansal Neuro Clinic. All Rights Reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs">
              <Link to="/privacy-policy" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                <Shield className="w-3.5 h-3.5" /> Privacy Policy
              </Link>
              <span className="text-background/20">•</span>
              <Link to="/terms" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                <ScrollText className="w-3.5 h-3.5" /> Terms & Conditions
              </Link>
            </div>
          </div>

          {/* Credit — centered at the very bottom */}
          <div className="mt-4 flex justify-center">
            <a
              href={settings.credit_url || "https://technosters.com"}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 text-xs font-medium text-background/70 hover:text-primary transition-colors"
            >
              <OptimizedImage src="/technosters-logo.png" alt="Technosters" className="h-6 w-auto object-contain bg-white rounded px-1.5 py-0.5" />
              <span className="text-background/50 group-hover:text-primary/80 transition-colors">Designed &amp; Developed By —</span>
              
              <span className="relative bg-gradient-to-r from-primary via-primary/90 to-primary/60 bg-clip-text text-transparent font-semibold tracking-wide">
                {settings.credit_text || "Technosters Technologies Pvt. Ltd."}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-primary to-primary/40 group-hover:w-full transition-all duration-500 ease-out shadow-[0_0_8px_hsl(var(--primary)/0.6)]" />
              </span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
