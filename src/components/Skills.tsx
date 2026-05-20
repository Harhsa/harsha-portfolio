"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Shield, Server, Cloud, BarChart2, Wrench } from "lucide-react";
import type { ElementType } from "react";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, ElementType> = {
  brain: Brain,
  shield: Shield,
  server: Server,
  cloud: Cloud,
  chart: BarChart2,
  wrench: Wrench,
};

const ACCENT_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  brain:  { bg: "rgba(194,102,45,0.08)",  border: "rgba(194,102,45,0.2)",  text: "#c2662d" },
  shield: { bg: "rgba(59,139,186,0.08)",  border: "rgba(59,139,186,0.2)",  text: "#3b8bba" },
  server: { bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.18)", text: "#a78bfa" },
  cloud:  { bg: "rgba(34,197,94,0.07)",   border: "rgba(34,197,94,0.18)",  text: "#4ade80" },
  chart:  { bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.18)", text: "#fbbf24" },
  wrench: { bg: "rgba(194,102,45,0.08)",  border: "rgba(194,102,45,0.2)",  text: "#c2662d" },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan/3 rounded-full blur-[220px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">{"// Tech Stack"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Engineering Arsenal
          </h2>
          <p className="mt-3 text-sm text-text-muted max-w-lg leading-relaxed">
            Production tools across AI/ML, cybersecurity, backend, and cloud —
            hands-on, not theoretical.
          </p>
          <div className="mt-4 w-12 h-px bg-accent/50" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon] || Wrench;
            const colors = ACCENT_COLORS[category.icon] || ACCENT_COLORS.wrench;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-5 rounded-2xl bg-bg-card border border-border hover:border-opacity-50 transition-all duration-400 overflow-hidden"
                style={{
                  transition: "border-color 0.35s, box-shadow 0.35s, transform 0.35s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = colors.border;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px ${colors.border}`;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                  (e.currentTarget as HTMLElement).style.transform = "";
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
                  >
                    <Icon size={17} style={{ color: colors.text }} />
                  </div>
                  <h3 className="text-sm font-heading font-semibold text-text-primary">
                    {category.title}
                  </h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-bg-elevated text-text-secondary border border-border transition-all duration-250 cursor-default"
                      style={{ transition: "border-color 0.25s, color 0.25s" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = colors.border;
                        (e.currentTarget as HTMLElement).style.color = colors.text;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "";
                        (e.currentTarget as HTMLElement).style.color = "";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Decorative corner glow */}
                <div
                  className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"
                  style={{ background: colors.bg }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
