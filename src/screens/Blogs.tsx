"use client";

import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import LazyImage from "@/components/LazyImage";
import { CalendarDays, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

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

interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image_url: string;
  published_at: string | null;
  created_at: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const Blogs = ({ blogs }: { blogs: Blog[] }) => {

  useSEO({
    title: "Health Articles & Neurology Blog | Dr. Bharti Bansal",
    description: "Expert articles on migraine, nerve disorders, brain health and lifestyle tips by Dr. Bharti Bansal, leading neurologist in Agra.",
    path: "/blogs",
    keywords: "neurology blog, migraine articles, brain health tips, nerve disorder articles",
  });

  const getImage = (blog: Blog) => blogImageMap[blog.slug] || blog.image_url;

  return (
    <Layout>
      {/* Attractive Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <BookOpen className="w-4 h-4" />
            Health Articles
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">Latest Articles & Insights</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} className="text-primary-foreground/70 mt-3 max-w-xl mx-auto">
            Stay informed with expert articles on neurological health, treatments, and wellness tips.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          {blogs.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No blog posts yet.</p>
          ) : (
            <>
            <h2 className="sr-only">Latest health articles and neurology insights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog, i) => {
                const img = getImage(blog);
                return (
                  <motion.div key={blog.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <Link to={`/blogs/${blog.slug}`} className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover:shadow-primary hover-lift group block">
                      {img && (
                        <LazyImage
                          wrapperClassName="h-40"
                          src={img}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="p-5">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                          <CalendarDays className="w-3.5 h-3.5" />
                          {new Date(blog.published_at || blog.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </div>
                        <h3 className="text-base font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">{blog.title}</h3>
                        {blog.excerpt && <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{blog.excerpt}</p>}
                        <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold mt-3 group-hover:gap-2 transition-all" aria-label={`Read full article: ${blog.title}`}>
                          Read full article <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blogs;
