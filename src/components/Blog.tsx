"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Clock, BookOpen } from "lucide-react";
import { blogPosts } from "@/lib/data";

const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  "AI Engineering":    { bg: "rgba(194,102,45,0.08)", border: "rgba(194,102,45,0.22)", text: "#c2662d" },
  "Cybersecurity":     { bg: "rgba(59,139,186,0.08)", border: "rgba(59,139,186,0.22)", text: "#5ba3cc" },
  "Computer Vision":   { bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)",  text: "#a78bfa" },
  "NLP":               { bg: "rgba(34,197,94,0.07)",  border: "rgba(34,197,94,0.2)",   text: "#4ade80" },
};

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">{"// Insights"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Engineering Blog
          </h2>
          <p className="mt-3 text-sm text-text-muted max-w-xl leading-relaxed">
            Deep dives into AI systems, cybersecurity practices, and engineering
            decisions behind real production projects.
          </p>
          <div className="mt-4 w-16 h-px bg-accent/40" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {blogPosts.map((post, i) => {
            const colors = CATEGORY_COLORS[post.category] || CATEGORY_COLORS["AI Engineering"];

            return (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative p-6 rounded-2xl bg-bg-card border border-border transition-all duration-350 overflow-hidden cursor-pointer"
                style={{ transition: "border-color 0.35s, box-shadow 0.35s, transform 0.35s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = colors.border;
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(0,0,0,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                  (e.currentTarget as HTMLElement).style.transform = "";
                }}
              >
                {/* Category + meta */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-2.5 py-1 text-[10px] font-mono rounded-lg border"
                    style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                  >
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-text-muted font-mono">
                    <Clock size={9} />
                    {post.readTime}
                  </span>
                  <span className="ml-auto text-[10px] text-text-muted font-mono">{post.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-heading font-semibold text-text-primary group-hover:text-accent transition-colors duration-300 leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="mt-2.5 text-sm text-text-muted leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Read more row */}
                <div className="mt-5 flex items-center gap-2 text-[11px] font-medium" style={{ color: colors.text }}>
                  <BookOpen size={12} />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Read article</span>
                  <ArrowUpRight
                    size={13}
                    className="ml-auto text-text-muted group-hover:text-current group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                  />
                </div>

                {/* Subtle glow layer */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 100% 0%, ${colors.bg} 0%, transparent 60%)` }}
                />
              </motion.article>
            );
          })}
        </div>

        {/* Coming soon note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center text-xs text-text-muted font-mono"
        >
          Full articles coming soon — follow on{" "}
          <a
            href="https://www.linkedin.com/in/harsha-vardhan-dasari-no1/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            LinkedIn
          </a>{" "}
          for updates.
        </motion.p>
      </div>
    </section>
  );
}
