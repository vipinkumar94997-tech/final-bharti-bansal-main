"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ArrowLeft, CalendarDays, Phone, ArrowRight } from "lucide-react";
import AppointmentDialog from "@/components/AppointmentDialog";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useSEO } from "@/hooks/useSEO";

// Blog image mapping
import headacheBlog from "@/assets/blog/headache-blog.webp";
import nerveDisordersBlog from "@/assets/blog/nerve-disorders-blog.webp";
import brainHealthBlog from "@/assets/blog/brain-health-blog.webp";
import lifestyleBlog from "@/assets/blog/lifestyle-blog.webp";
import nerveTreatmentBlog from "@/assets/blog/nerve-treatment-blog.webp";

const blogImageMap: Record<string, string> = {
  "best-treatment-headache-migraine": headacheBlog.src,
  "common-causes-chronic-headache": headacheBlog.src,
  "migraine-vs-normal-headache": headacheBlog.src,
  "early-signs-nerve-disorders": nerveDisordersBlog.src,
  "symptoms-nerve-weakness-treatments": nerveTreatmentBlog.src,
  "when-visit-neurologist-nerve-pain": nerveTreatmentBlog.src,
  "treatment-options-nerve-diseases": nerveTreatmentBlog.src,
  "neurological-disorders-daily-life": brainHealthBlog.src,
  "understanding-brain-nerve-health": brainHealthBlog.src,
  "lifestyle-tips-reduce-migraine": lifestyleBlog.src,
};

export interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  image_url: string;
  published_at: string | null;
  created_at: string;
}

const BlogDetail = ({ blog, relatedBlogs }: { blog: Blog; relatedBlogs: Blog[] }) => {
  const slug = blog.slug;
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  const heroImage = blog ? (blogImageMap[blog.slug] || blog.image_url) : undefined;

  useSEO({
    title: blog ? `${blog.title} | Dr. Bharti Bansal`.slice(0, 60) : "Article | Dr. Bharti Bansal Neuro Clinic",
    description: (blog?.excerpt || "Health article from Dr. Bharti Bansal — neurologist in Agra.").slice(0, 158),
    path: `/blogs/${slug || ""}`,
    image: heroImage,
    type: "article",
    jsonLdId: "blog-article-ld",
    jsonLd: blog ? {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: blog.title,
      description: blog.excerpt,
      image: heroImage,
      datePublished: blog.published_at || blog.created_at,
      dateModified: blog.published_at || blog.created_at,
      author: { "@type": "Person", name: "Dr. Bharti Bansal" },
      publisher: {
        "@type": "Organization",
        name: "Dr. Bharti Bansal Neuro Clinic",
      },
      mainEntityOfPage: `https://drbhartibansal1.lovable.app/blogs/${blog.slug}`,
    } : null,
  });

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let bulletGroup: string[] = [];
    let numberedGroup: { num: string; text: string }[] = [];

    const renderInline = (text: string): React.ReactNode[] => {
      const parts = text.split(/(\*\*[^*]+\*\*)/g);
      return parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="font-bold text-foreground">{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      });
    };

    const flushBullets = () => {
      if (bulletGroup.length === 0) return;
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-5 space-y-3 pl-2">
          {bulletGroup.map((text, j) => (
            <li key={j} className="flex items-start gap-3 text-muted-foreground leading-relaxed text-[15px]">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-[9px]" />
              <span>{renderInline(text)}</span>
            </li>
          ))}
        </ul>
      );
      bulletGroup = [];
    };

    const flushNumbered = () => {
      if (numberedGroup.length === 0) return;
      elements.push(
        <ol key={`ol-${elements.length}`} className="my-5 space-y-4 pl-1">
          {numberedGroup.map((item, j) => (
            <li key={j} className="flex items-start gap-3.5 text-muted-foreground leading-relaxed text-[15px]">
              <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {item.num}
              </span>
              <span className="pt-0.5">{renderInline(item.text)}</span>
            </li>
          ))}
        </ol>
      );
      numberedGroup = [];
    };

    lines.forEach((paragraph, i) => {
      const trimmed = paragraph.trim();
      if (!trimmed) { flushBullets(); flushNumbered(); return; }

      // Inline image markers [IMAGE:url]
      const imageMatch = trimmed.match(/^\[IMAGE:(.*?)\]$/);
      if (imageMatch) {
        flushBullets(); flushNumbered();
        elements.push(
          <div key={i} className="my-6 rounded-xl overflow-hidden shadow-card">
            <OptimizedImage src={imageMatch[1]} alt={`Illustration for article: ${blog?.title || "health article"}`} className="w-full h-auto max-h-80 object-cover" loading="lazy" />
          </div>
        );
        return;
      }

      // H2 Headings (## )
      if (trimmed.startsWith("## ")) {
        flushBullets(); flushNumbered();
        elements.push(
          <h2 key={i} className="text-xl sm:text-2xl font-bold mt-10 mb-4 text-foreground border-l-4 border-primary pl-4 py-1">
            {trimmed.replace(/^##\s*/, "")}
          </h2>
        );
        return;
      }

      // H3 Headings (### )
      if (trimmed.startsWith("### ")) {
        flushBullets(); flushNumbered();
        elements.push(
          <h3 key={i} className="text-lg sm:text-xl font-semibold mt-7 mb-3 text-foreground">
            {trimmed.replace(/^###\s*/, "")}
          </h3>
        );
        return;
      }

      // Numbered list
      const numberedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)/);
      if (numberedMatch) {
        flushBullets();
        numberedGroup.push({ num: numberedMatch[1], text: numberedMatch[2] });
        return;
      }

      // Bullet points
      if (trimmed.startsWith("- ") || trimmed.startsWith("• ") || trimmed.startsWith("* ")) {
        flushNumbered();
        bulletGroup.push(trimmed.replace(/^[-•*]\s*/, ""));
        return;
      }

      flushBullets(); flushNumbered();
      elements.push(<p key={i} className="text-muted-foreground leading-relaxed mb-4 text-[15px]">{renderInline(trimmed)}</p>);
    });

    flushBullets();
    flushNumbered();
    return elements;
  };

  const getImage = (b: Blog) => blogImageMap[b.slug] || b.image_url;

  return (
    <Layout>
      <ReadingProgressBar />
      {/* Full-width hero with background image */}
      <section className="relative overflow-hidden min-h-[50vh] sm:min-h-[55vh] flex items-end">
        {heroImage && (
          <>
            <OptimizedImage src={heroImage} alt={blog.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
          </>
        )}
        {!heroImage && <div className="absolute inset-0 hero-gradient" />}
        <div className="container mx-auto relative z-10 pb-10 pt-24 sm:pb-14">
          <nav className="flex items-center gap-2 text-xs text-white/70 mb-4">
            <Link to="/" className="hover:text-white transition-colors">🏠 Home</Link>
            <span>›</span>
            <Link to="/blogs" className="hover:text-white transition-colors">Blog</Link>
            <span>›</span>
            <span className="text-white/90 line-clamp-1 max-w-[200px]">{blog.title}</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold max-w-3xl text-white drop-shadow-lg">
            {blog.title}
          </motion.h1>
          <div className="flex items-center gap-2 text-white/70 text-xs mt-3">
            <CalendarDays className="w-3.5 h-3.5" />
            {new Date(blog.published_at || blog.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 md:py-20">
        <div className="container mx-auto max-w-3xl">

          <article className="prose-custom">
            {renderContent(blog.content)}
          </article>

          {/* CTA Section */}
          <div className="mt-12 bg-accent rounded-xl p-6 sm:p-8 border border-primary/20">
            <h3 className="text-lg font-bold mb-2">Need Expert Neurological Care?</h3>
            <p className="text-muted-foreground text-sm mb-4">Book an appointment with Dr. Bharti Bansal for comprehensive diagnosis and treatment.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors shadow-primary text-sm">
                Book Appointment <ArrowRight className="w-4 h-4" />
              </button>
              <a href="https://wa.me/918881843961" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-sm">
                <Phone className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Related treatment links */}
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="text-sm font-semibold text-foreground">Related Treatments:</span>
            <Link to="/treatments/headache-migraine" className="text-sm text-primary hover:underline">Headache & Migraine</Link>
            <Link to="/treatments/nerve-diseases" className="text-sm text-primary hover:underline">Nerve Diseases</Link>
            <Link to="/treatments/stroke" className="text-sm text-primary hover:underline">Stroke</Link>
            <Link to="/treatments/epilepsy" className="text-sm text-primary hover:underline">Epilepsy</Link>
          </div>

          {/* Related Blog Cards */}
          {relatedBlogs.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-bold mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedBlogs.map(b => {
                  const img = getImage(b);
                  return (
                    <Link key={b.id} to={`/blogs/${b.slug}`} className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover:border-primary/20 hover-lift group block">
                      {img && (
                        <div className="h-32 overflow-hidden">
                          <OptimizedImage src={img} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        </div>
                      )}
                      <div className="p-3">
                        <h4 className="text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">{b.title}</h4>
                        {b.excerpt && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{b.excerpt}</p>}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default BlogDetail;
