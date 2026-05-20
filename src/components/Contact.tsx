"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, MessageCircle, MapPin, Clock, CheckCircle } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { siteConfig } from "@/lib/data";

const SOCIAL_LINKS = [
  {
    icon: Github,
    href: siteConfig.links.github,
    label: "GitHub",
    desc: "See my code",
    color: "#e0e0e0",
    bg: "rgba(224,224,224,0.07)",
    border: "rgba(224,224,224,0.14)",
  },
  {
    icon: Linkedin,
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
    desc: "Professional profile",
    color: "#0a8dd4",
    bg: "rgba(10,141,212,0.07)",
    border: "rgba(10,141,212,0.2)",
  },
  {
    icon: MessageCircle,
    href: siteConfig.links.whatsapp,
    label: "WhatsApp",
    desc: "Quick connect",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.07)",
    border: "rgba(34,197,94,0.2)",
  },
  {
    icon: Mail,
    href: siteConfig.links.email,
    label: "Email",
    desc: "dasariharshavardhan2002@gmail.com",
    color: "#c2662d",
    bg: "rgba(194,102,45,0.07)",
    border: "rgba(194,102,45,0.2)",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", company: "", role: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      window.location.href = `mailto:dasariharshavardhan2002@gmail.com?subject=Opportunity from ${formState.company || "Recruiter"}&body=${encodeURIComponent(`Hi Harsha,\n\nMy name is ${formState.name}.\nRole: ${formState.role}\n\n${formState.message}`)}`;
      setSubmitted(true);
      setFormState({ name: "", email: "", company: "", role: "", message: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const input = "w-full px-4 py-3 text-sm bg-bg-elevated border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/15 transition-all duration-300";

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-accent/3 rounded-full blur-[280px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="section-label">{"// Get In Touch"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-3 text-sm text-text-muted max-w-md mx-auto leading-relaxed">
            Open to AI engineering, cybersecurity, and backend roles.
            Let&apos;s connect and build something great.
          </p>
          <div className="mt-4 w-16 h-px bg-accent/40 mx-auto" />
        </motion.div>

        {/* Status strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs text-text-muted font-mono"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            Open to opportunities
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={11} className="text-accent/70" />
            India (remote-ready)
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={11} className="text-accent/70" />
            Responds within 24h
          </span>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Social cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-3"
          >
            <p className="text-xs font-mono text-text-muted mb-1 tracking-widest uppercase">Connect via</p>
            {SOCIAL_LINKS.map(({ icon: Icon, href, label, desc, color, bg, border }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-bg-card border border-border transition-all duration-350 hover:-translate-y-0.5"
                style={{ transition: "border-color 0.3s, box-shadow 0.3s, transform 0.2s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = border;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px rgba(0,0,0,0.25)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: bg, border: `1px solid ${border}` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-text-primary">{label}</p>
                  <p className="text-[11px] text-text-muted truncate">{desc}</p>
                </div>
                <div style={{ color }} className="opacity-0 group-hover:opacity-70 transition-opacity shrink-0">
                  →
                </div>
              </a>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-7 rounded-2xl glass border border-border">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-base font-heading font-semibold text-text-primary">Message Sent!</h3>
                  <p className="mt-2 text-sm text-text-muted">Your email client should have opened. Talk soon.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs text-accent underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-text-muted mb-1.5 font-medium">Name *</label>
                      <input type="text" required placeholder="Your name" value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label className="block text-xs text-text-muted mb-1.5 font-medium">Email *</label>
                      <input type="email" required placeholder="you@company.com" value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })} className={input} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-text-muted mb-1.5 font-medium">Company</label>
                      <input type="text" placeholder="Company name" value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label className="block text-xs text-text-muted mb-1.5 font-medium">Role</label>
                      <input type="text" placeholder="Position you're hiring for" value={formState.role}
                        onChange={(e) => setFormState({ ...formState, role: e.target.value })} className={input} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-text-muted mb-1.5 font-medium">Message *</label>
                    <textarea required rows={5} placeholder="Tell me about the opportunity..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={`${input} resize-none`} />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed py-3"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                        </svg>
                        Opening email client...
                      </span>
                    ) : (
                      <>
                        <Send size={14} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
