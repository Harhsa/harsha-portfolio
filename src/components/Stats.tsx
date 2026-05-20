"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { stats } from "@/lib/data";

function Counter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2200;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-3xl lg:text-4xl font-heading font-bold text-text-primary tabular-nums">
      {count.toLocaleString()}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      {/* Background divider glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary/40 to-bg-primary" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-accent/4 blur-[120px] rounded-full pointer-events-none" />
      <div className="glow-line absolute top-0 left-0 right-0" />
      <div className="glow-line absolute bottom-0 left-0 right-0" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="group relative p-5 rounded-2xl bg-bg-card border border-border hover:border-accent/20 transition-all duration-400 text-center overflow-hidden"
              style={{ transition: "border-color 0.35s, box-shadow 0.35s, transform 0.35s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(194,102,45,0.12)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "";
                (e.currentTarget as HTMLElement).style.transform = "";
              }}
            >
              <Counter target={stat.value} suffix={stat.suffix} inView={isInView} />
              <p className="mt-2 text-[11px] text-text-muted leading-tight font-mono">{stat.label}</p>
              <div className="absolute inset-0 rounded-2xl bg-accent/[0.015] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
