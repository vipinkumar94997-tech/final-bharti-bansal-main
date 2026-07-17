"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { BookOpen, ArrowRight } from "lucide-react";
import { dataClient } from "@/lib/browser-data";

interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  image_url: string | null;
}

interface Props {
  /** Keywords to match against blog title/excerpt for relevance */
  keywords?: string[];
  title?: string;
  limit?: number;
}

const SuggestedBlogs = ({ keywords = [], title = "Read more from our blog", limit = 3 }: Props) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const keywordKey = keywords.join("|");

  useEffect(() => {
    (async () => {
      const { data } = await dataClient
        .from("blogs")
        .select("id, slug, title, excerpt, image_url")
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(20);
      if (!data) return;
      const kws = keywordKey.split("|").map((keyword) => keyword.toLowerCase()).filter(Boolean);
      const scored = (data as Blog[])
        .map((b) => {
          const hay = `${b.title} ${b.excerpt || ""}`.toLowerCase();
          const score = kws.reduce((s, k) => s + (hay.includes(k) ? 1 : 0), 0);
          return { b, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((x) => x.b);
      setBlogs(scored);
    })();
  }, [keywordKey, limit]);

  if (blogs.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="flex items-end justify-between mb-7 flex-wrap gap-3">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> From The Blog
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">{title}</h2>
          </div>
          <Link to="/blogs" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogs.map((b) => (
            <Link
              key={b.id}
              to={`/blogs/${b.slug}`}
              className="bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:border-primary/30 hover:shadow-primary hover-lift group block"
            >
              {b.image_url && (
                <div className="aspect-[16/9] overflow-hidden">
                  <OptimizedImage src={b.image_url} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-5">
                <h3 className="text-base font-semibold line-clamp-2 group-hover:text-primary transition-colors">{b.title}</h3>
                {b.excerpt && <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{b.excerpt}</p>}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                  Read article <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuggestedBlogs;
