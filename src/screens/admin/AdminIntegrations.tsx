"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Save, Loader2, Code2, BarChart3, Search, Tag, Facebook, FileCode } from "lucide-react";

const customCodeKeys = [
  {
    key: "custom_code_head",
    label: "Head Section Code",
    description: "Injected inside <head>. Use for meta tags, verification codes, or scripts that must load early.",
    placeholder: `<!-- e.g. verification meta or preload -->`,
  },
  {
    key: "custom_code_body",
    label: "Body Section Code (top)",
    description: "Injected right after <body> opens. Use for GTM noscript pixels or top-of-body scripts.",
    placeholder: `<!-- e.g. GTM noscript pixel -->`,
  },
  {
    key: "custom_code_footer",
    label: "Footer Section Code (before </body>)",
    description: "Injected at the end of <body>. Use for chat widgets, remarketing, or deferred scripts.",
    placeholder: `<!-- e.g. chat widget script -->`,
  },
];

const integrationKeys = [
  {
    key: "google_analytics_code",
    label: "Google Analytics",
    icon: BarChart3,
    placeholder: `<!-- Google tag (gtag.js) -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>`,
    description: "Paste your full Google Analytics tracking code here. It will be automatically added to the website header.",
  },
  {
    key: "google_search_console_code",
    label: "Google Search Console",
    icon: Search,
    placeholder: `<meta name="google-site-verification" content="your-verification-code" />`,
    description: "Paste the meta verification tag from Google Search Console.",
  },
  {
    key: "google_tag_manager_code",
    label: "Google Tag Manager",
    icon: Tag,
    placeholder: `<!-- Google Tag Manager -->\n<script>(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>`,
    description: "Paste your full GTM container snippet. It will be injected into the header.",
  },
  {
    key: "facebook_pixel_code",
    label: "Facebook Pixel",
    icon: Facebook,
    placeholder: `<!-- Facebook Pixel Code -->\n<script>\n!function(f,b,e,v,n,t,s){...};\nfbq('init', 'YOUR_PIXEL_ID');\nfbq('track', 'PageView');\n</script>\n<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/></noscript>`,
    description: "Paste your full Facebook Pixel code. Both script and noscript tags will be handled.",
  },
];

const AdminIntegrations = () => {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await dataClient.from("site_settings").select("*");
      const map: Record<string, string> = {};
      if (data) data.forEach((s) => { map[s.key] = s.value; });
      setSettings(map);
      setLoading(false);
    };
    fetch();
  }, []);

  const saveOne = async (key: string, label: string) => {
    setSavingKey(key);
    const { error } = await dataClient
      .from("site_settings")
      .upsert({ key, value: settings[key] || "" }, { onConflict: "key" });
    if (error) toast.error(`Failed to save ${label}`);
    else toast.success(`${label} saved!`);
    setSavingKey(null);
  };

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  const SaveBtn = ({ k, label }: { k: string; label: string }) => (
    <Button size="sm" onClick={() => saveOne(k, label)} disabled={savingKey === k}>
      {savingKey === k ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
      Save
    </Button>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold flex items-center gap-2">
          <Code2 className="w-6 h-6 text-primary" /> Integrations & Tracking
        </h1>
      </div>

      <p className="text-sm text-muted-foreground mb-6">
        Add tracking codes below. Each section has its own Save button.
      </p>

      <div className="max-w-2xl space-y-6">
        {integrationKeys.map((item) => (
          <div key={item.key} className="bg-card rounded-xl border border-border p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <item.icon className="w-5 h-5 text-primary" /> {item.label}
              </h3>
              <SaveBtn k={item.key} label={item.label} />
            </div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
            <div>
              <Label>Tracking Code</Label>
              <Textarea
                value={settings[item.key] || ""}
                onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                rows={6}
                placeholder={item.placeholder}
                className="font-mono text-xs"
              />
            </div>
          </div>
        ))}

        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2 border-b border-border pb-2">
            <FileCode className="w-5 h-5 text-primary" /> Custom Code
          </h3>
          <p className="text-xs text-muted-foreground">
            Add custom HTML/JS snippets that will be injected into the head, top of body, or before the closing body tag on every page. Each section saves independently.
          </p>
          {customCodeKeys.map((item) => (
            <div key={item.key} className="space-y-2 border-t border-border pt-4 first:border-t-0 first:pt-0">
              <div className="flex items-center justify-between">
                <Label className="font-semibold">{item.label}</Label>
                <SaveBtn k={item.key} label={item.label} />
              </div>
              <p className="text-xs text-muted-foreground">{item.description}</p>
              <Textarea
                value={settings[item.key] || ""}
                onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                rows={6}
                placeholder={item.placeholder}
                className="font-mono text-xs"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminIntegrations;
