"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Cloud, Server, Briefcase, Award, ExternalLink, CheckCircle } from "lucide-react";
import type { ElementType } from "react";
import { experience, certifications } from "@/lib/data";

const certIconMap: Record<string, ElementType> = {
  shield: Shield,
  cloud: Cloud,
  server: Server,
};

const CERT_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  accent: {
    bg: "rgba(194,102,45,0.08)",
    border: "rgba(194,102,45,0.22)",
    text: "#c2662d",
    glow: "rgba(194,102,45,0.06)",
  },
  cyan: {
    bg: "rgba(59,139,186,0.08)",
    border: "rgba(59,139,186,0.22)",
    text: "#5ba3cc",
    glow: "rgba(59,139,186,0.05)",
  },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan/3 rounded-full blur-[180px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-label">{"// Career"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Experience &amp; Certifications
          </h2>
          <div className="mt-4 w-16 h-px bg-accent/45" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* ── Experience Timeline ── */}
          <div>
            <h3 className="text-base font-heading font-semibold text-text-primary mb-8 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Briefcase size={15} className="text-accent" />
              </div>
              Experience
            </h3>

            <div className="relative">
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

              <div className="space-y-7">
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                    className="relative pl-12"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-bg-card border-2 border-accent/30 flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>

                    <div className="p-5 rounded-2xl bg-bg-card border border-border hover:border-accent/22 transition-all duration-350 group"
                      style={{ transition: "border-color 0.35s, box-shadow 0.35s" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = "";
                      }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h4 className="text-sm font-heading font-semibold text-text-primary leading-tight">
                          {exp.role}
                        </h4>
                        <span className="text-[10px] font-mono text-text-muted shrink-0 mt-0.5 px-2 py-0.5 rounded-md bg-bg-elevated border border-border">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-accent font-semibold font-mono mb-2.5 tracking-wide">
                        @ {exp.company}
                      </p>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="tech-pill">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Certifications ── */}
          <div>
            <h3 className="text-base font-heading font-semibold text-text-primary mb-8 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Award size={15} className="text-accent" />
              </div>
              Certifications
            </h3>

            <div className="space-y-3.5">
              {certifications.map((cert, i) => {
                const Icon = certIconMap[cert.icon] || Shield;
                const colors = CERT_COLORS[cert.color] || CERT_COLORS.accent;

                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                    className="group relative p-4 rounded-2xl bg-bg-card border border-border transition-all duration-350 overflow-hidden"
                    style={{ transition: "border-color 0.35s, box-shadow 0.35s" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = colors.border;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${colors.glow}`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "";
                      (e.currentTarget as HTMLElement).style.boxShadow = "";
                    }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                        style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
                      >
                        <Icon size={20} style={{ color: colors.text }} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-heading font-semibold text-text-primary leading-tight">
                            {cert.title}
                          </h4>
                          <span
                            className="text-[10px] font-mono shrink-0 mt-0.5 px-2 py-0.5 rounded-md border"
                            style={{ color: colors.text, borderColor: colors.border, background: colors.bg }}
                          >
                            {cert.year}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <CheckCircle size={11} className="text-emerald-400 shrink-0" />
                          <span className="text-xs text-text-muted">{cert.issuer}</span>
                        </div>
                        <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>

                      {/* Link */}
                      {cert.credlyUrl && (
                        <a
                          href={cert.credlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg text-text-muted hover:text-accent transition-colors duration-200 shrink-0 opacity-0 group-hover:opacity-100"
                          title="Verify on Credly"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>

                    {/* Subtle glow decoration */}
                    <div
                      className="absolute -right-4 -top-4 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ background: colors.glow }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Credly CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="mt-6"
            >
              <a
                href="https://www.credly.com/users/harsha-vardhan-dasari/badges#credly"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-border bg-bg-card text-text-secondary text-sm hover:border-accent/30 hover:text-accent transition-all duration-300 group"
              >
                <Award size={14} />
                View All Verified Badges on Credly
                <ExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
