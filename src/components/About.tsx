"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const philosophyCards = [
    { title: "Security First", desc: "Every system I build starts with threat modeling and secure defaults", icon: "🛡️" },
    { title: "Production Mindset", desc: "Code that ships, scales, and doesn't break under real load", icon: "🚀" },
    { title: "Data-Driven", desc: "Decisions backed by metrics, benchmarks, and rigorous analysis", icon: "📊" },
    { title: "Continuous Learning", desc: "Always evolving with the threat and technology landscape", icon: "⚡" },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan/3 rounded-full blur-[180px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-label">{"// About"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Engineering Journey
          </h2>
          <div className="mt-4 w-16 h-px bg-accent/40" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Left — Bio + philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-y-4">
              <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                I&apos;m a{" "}
                <span className="text-accent font-semibold">Security-Focused AI Engineer</span>{" "}
                who builds intelligent systems with security at the core. My work
                bridges the gap between AI/ML innovation and cybersecurity resilience.
              </p>
              <p className="text-sm text-text-muted leading-[1.8]">
                From penetration testing web applications to training computer vision
                models, I approach every project with a systems-engineering mindset —
                understanding how components interact, where vulnerabilities lie, and
                how to build robust, scalable solutions.
              </p>
              <p className="text-sm text-text-muted leading-[1.8]">
                I believe in building things that matter — secure file storage for
                real users, AI systems that solve tangible problems, and backend
                architectures designed for production resilience.
              </p>
            </div>

            {/* Philosophy cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {philosophyCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="p-4 rounded-xl bg-bg-card border border-border hover:border-accent/22 transition-all duration-300 group"
                  style={{ transition: "border-color 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-lg">{card.icon}</span>
                    <h4 className="text-sm font-heading font-semibold text-text-primary">{card.title}</h4>
                  </div>
                  <p className="text-[11px] text-text-muted leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-base font-heading font-semibold text-text-primary mb-8">
              Transformation Timeline
            </h3>

            <div className="relative">
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

              <div className="space-y-10">
                {timeline.map((entry, i) => (
                  <motion.div
                    key={entry.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                    className="relative pl-12"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-bg-card border-2 border-accent/35 flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="px-3 py-1 text-xs font-mono rounded-full bg-accent/10 text-accent border border-accent/22">
                          {entry.year}
                        </span>
                        <h4 className="text-sm font-heading font-semibold text-text-primary">
                          {entry.title}
                        </h4>
                      </div>
                      <ul className="space-y-2">
                        {entry.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-accent/50 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
