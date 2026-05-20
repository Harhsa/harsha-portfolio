"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";
import { ExternalLink, CheckCircle, Clock } from "lucide-react";
import { Github } from "@/components/icons";

// Only show projects that have real demo URLs or GitHub links
const LIVE_PROJECTS = [
  { id: "ai-career-intelligence",  url: "https://ai-career-intelligence-system.streamlit.app/", type: "live" },
  { id: "loan-default-risk",        url: "https://harsha-loan-default-risk.streamlit.app/",        type: "live" },
  { id: "secure-file-vault",        url: "https://secure-file-vault-mpkk.onrender.com/",           type: "live" },
  { id: "fitbit-analytics",         url: "https://public.tableau.com/app/profile/dasari.harsha.vardhan/viz/FitbitDashboard_17242296141880/Home", type: "live" },
  { id: "ivf-trigger-prediction",   url: "https://github.com/Harhsa",                              type: "github" },
  { id: "road-sign-detection",      url: "https://github.com/Harhsa",                              type: "github" },
];

export default function LiveProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary/25 to-bg-primary pointer-events-none" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-9"
        >
          <span className="section-label">{"// Deployments"}</span>
          <h2 className="mt-3 text-2xl md:text-3xl font-heading font-bold text-text-primary">
            Live Systems
          </h2>
          <p className="mt-2 text-sm text-text-muted">Real deployments — you can visit them right now.</p>
          <div className="mt-4 w-12 h-px bg-accent/45" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LIVE_PROJECTS.map((lp, i) => {
            const project = projects.find((p) => p.id === lp.id);
            if (!project) return null;
            const isLive = lp.type === "live";

            return (
              <motion.div
                key={lp.id}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-5 rounded-2xl bg-bg-card border border-border transition-all duration-350 overflow-hidden"
                style={{ transition: "border-color 0.35s, box-shadow 0.35s, transform 0.35s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = isLive ? "rgba(34,197,94,0.3)" : "rgba(194,102,45,0.25)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(0,0,0,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                  (e.currentTarget as HTMLElement).style.transform = "";
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-sm font-heading font-semibold text-text-primary leading-tight pr-2 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  {isLive ? (
                    <span className="flex items-center gap-1.5 px-2 py-1 text-[9px] font-mono rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      <CheckCircle size={9} />
                      Live
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 px-2 py-1 text-[9px] font-mono rounded-full bg-bg-elevated text-text-muted border border-border shrink-0">
                      <Clock size={9} />
                      GitHub
                    </span>
                  )}
                </div>

                <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-lg bg-bg-elevated text-text-muted border border-border">
                    {project.category}
                  </span>
                  <a
                    href={lp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
                      isLive ? "text-emerald-400 hover:text-emerald-300" : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {isLive ? <ExternalLink size={11} /> : <Github size={11} />}
                    {isLive ? "Visit" : "View Code"}
                  </a>
                </div>

                {/* Glow corner */}
                <div
                  className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: isLive ? "rgba(34,197,94,0.06)" : "rgba(194,102,45,0.04)" }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
