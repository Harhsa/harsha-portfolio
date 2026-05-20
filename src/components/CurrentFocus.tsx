"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, CheckCircle, Clock } from "lucide-react";
import { currentFocus } from "@/lib/data";

const STATUS_MAP = {
  Live: { dot: "bg-emerald-400", text: "text-emerald-400", border: "border-emerald-500/25", badge: "Live" },
  Building: { dot: "bg-amber-400", text: "text-amber-400", border: "border-amber-500/25", badge: "Building" },
};

const ICON_MAP: Record<string, string> = {
  brain: "🧠",
  cpu: "⚙️",
  shield: "🛡️",
  scan: "🔍",
};

export default function CurrentFocus() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary/30 to-bg-primary" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="section-label">{"// Current Focus"}</span>
          <h2 className="mt-3 text-2xl md:text-3xl font-heading font-bold text-text-primary">
            What I&apos;m Building
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentFocus.map((item, i) => {
            const status = STATUS_MAP[item.status as keyof typeof STATUS_MAP] || STATUS_MAP.Building;
            const emoji = ICON_MAP[item.icon] || "🔧";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="group relative p-5 rounded-2xl bg-bg-card border border-border hover:border-accent/25 transition-all duration-350 overflow-hidden"
                style={{ transition: "border-color 0.35s, box-shadow 0.35s, transform 0.35s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(0,0,0,0.35)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                  (e.currentTarget as HTMLElement).style.transform = "";
                }}
              >
                {/* Icon + status */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{emoji}</span>
                  <span className={`flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 rounded-lg border ${status.border} ${status.text} bg-transparent`}>
                    {item.status === "Live" ? (
                      <CheckCircle size={9} />
                    ) : (
                      <Clock size={9} />
                    )}
                    {status.badge}
                  </span>
                </div>

                <h3 className="text-sm font-heading font-semibold text-text-primary mb-2 leading-tight group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-xs text-text-muted leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-accent hover:text-accent-light transition-colors"
                  >
                    <ExternalLink size={11} />
                    View Live
                  </a>
                )}

                {/* Glow decoration */}
                <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-accent/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
