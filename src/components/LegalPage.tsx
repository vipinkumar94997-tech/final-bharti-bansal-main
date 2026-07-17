"use client";

import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import { dataClient } from "@/lib/browser-data";
import { ShieldCheck, FileText, Sparkles } from "lucide-react";

interface Props {
  settingsKey: string;
  title: string;
}

// Section palette rotation for h2 blocks — matches clinic theme (cyan/turquoise family)
const sectionPalettes = [
  { bar: "bg-[hsl(187_75%_45%)]", chip: "bg-[hsl(187_70%_94%)] text-[hsl(187_75%_28%)]" },
  { bar: "bg-[hsl(174_70%_38%)]", chip: "bg-[hsl(174_55%_92%)] text-[hsl(174_70%_22%)]" },
  { bar: "bg-[hsl(200_75%_45%)]", chip: "bg-[hsl(200_70%_94%)] text-[hsl(200_75%_28%)]" },
  { bar: "bg-[hsl(160_65%_36%)]", chip: "bg-[hsl(160_60%_92%)] text-[hsl(160_65%_22%)]" },
];

const inline = (s: string) =>
  s
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-primary underline hover:text-primary/80" target="_blank" rel="noopener noreferrer">$1</a>');

// Parse markdown into structured sections (each h2 becomes a themed card)
interface Section {
  heading?: string;
  blocks: JSX.Element[];
}

const renderMarkdown = (md: string): Section[] => {
  const lines = md.split("\n");
  const sections: Section[] = [{ blocks: [] }];
  let listBuf: string[] = [];
  let para: string[] = [];
  let key = 0;

  const current = () => sections[sections.length - 1];
  const flushList = () => {
    if (!listBuf.length) return;
    current().blocks.push(
      <ul key={`ul-${key++}`} className="space-y-2 my-3">
        {listBuf.map((it, i) => (
          <li key={i} className="flex gap-2.5 text-foreground/80 leading-relaxed">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span dangerouslySetInnerHTML={{ __html: inline(it) }} />
          </li>
        ))}
      </ul>
    );
    listBuf = [];
  };
  const flushPara = () => {
    if (!para.length) return;
    current().blocks.push(
      <p key={`p-${key++}`} className="my-3 text-foreground/80 leading-relaxed" dangerouslySetInnerHTML={{ __html: inline(para.join(" ")) }} />
    );
    para = [];
  };

  lines.forEach((raw) => {
    const l = raw.trimEnd();
    if (/^#\s/.test(l)) {
      flushList(); flushPara();
      current().blocks.push(<h2 key={key++} className="font-display text-2xl md:text-3xl font-semibold mb-3">{l.slice(2)}</h2>);
    } else if (/^##\s/.test(l)) {
      flushList(); flushPara();
      sections.push({ heading: l.slice(3), blocks: [] });
    } else if (/^###\s/.test(l)) {
      flushList(); flushPara();
      current().blocks.push(<h3 key={key++} className="font-semibold text-lg mt-4 mb-2 text-foreground">{l.slice(4)}</h3>);
    } else if (/^-\s/.test(l)) { flushPara(); listBuf.push(l.slice(2)); }
    else if (l === "") { flushList(); flushPara(); }
    else { flushList(); para.push(l); }
  });
  flushList(); flushPara();
  return sections;
};

const LegalPage = ({ settingsKey, title }: Props) => {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const Icon = settingsKey === "privacy_policy_content" ? ShieldCheck : FileText;

  useEffect(() => {
    document.title = `${title} | Dr. Bharti Bansal Neuro Clinic`;
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = `${title} — Dr. Bharti Bansal Neuro Clinic, Agra. Read our ${title.toLowerCase()} for clinic services and WhatsApp communication.`;
  }, [title]);

  useEffect(() => {
    (async () => {
      const { data } = await dataClient.from("site_settings").select("value").eq("key", settingsKey).maybeSingle();
      setContent(data?.value || "");
      setLoading(false);
    })();
  }, [settingsKey]);

  const sections = content ? renderMarkdown(content) : [];
  // Skip empty intro sections
  const renderable = sections.filter((s) => s.heading || s.blocks.length > 0);

  return (
    <Layout>
      <section className="relative overflow-hidden text-primary-foreground">
        <PageHeaderBg />
        <div className="container mx-auto py-14 md:py-20 relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Legal & Compliance
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-3">{title}</h1>
          <p className="text-primary-foreground/80 max-w-2xl text-base sm:text-lg">
            Dr. Bharti Bansal Neuro Clinic, Agra — how we handle your information, appointments and communications.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          {loading ? (
            <div className="bg-card rounded-2xl border border-border p-8 shadow-card animate-pulse space-y-3">
              {[...Array(8)].map((_, i) => <div key={i} className="h-4 bg-muted rounded" />)}
            </div>
          ) : renderable.length ? (
            <div className="space-y-5">
              {renderable.map((s, i) => {
                const p = sectionPalettes[i % sectionPalettes.length];
                return (
                  <article
                    key={i}
                    className="relative bg-card rounded-2xl border border-border shadow-card hover:shadow-primary transition-shadow overflow-hidden"
                  >
                    <div className={`absolute left-0 top-4 bottom-4 w-1.5 rounded-full ${p.bar}`} />
                    <div className="p-6 md:p-8 pl-7 md:pl-9">
                      {s.heading && (
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`inline-flex items-center gap-1.5 ${p.chip} rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider`}>
                            <Icon className="w-3.5 h-3.5" /> Section {i}
                          </span>
                          <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground">{s.heading}</h2>
                        </div>
                      )}
                      <div className="text-[15px]">{s.blocks}</div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border p-10 text-center shadow-card">
              <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Content not yet configured. Admin can set this from Site Settings.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default LegalPage;
