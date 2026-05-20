"use client";

import { Mail, Award, Heart, ExternalLink } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { siteConfig, navItems } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border overflow-hidden">
      <div className="glow-line" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/20 to-bg-primary pointer-events-none" />

      <div className="container-custom relative z-10 px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Logo + tagline */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 group w-fit mb-4">
              <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/22 flex items-center justify-center group-hover:bg-accent/18 transition-all">
                <span className="text-accent font-heading font-bold text-sm">H</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-semibold text-text-primary text-sm tracking-wide">
                  Harsha<span className="text-accent">.</span>
                </span>
                <span className="text-[9px] text-text-muted font-mono tracking-wider">Security-Focused AI Engineer</span>
              </div>
            </a>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs">
              Building secure AI-powered systems, scalable backend architectures,
              and intelligent engineering solutions.
            </p>
            <div className="mt-5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
              <span className="text-[11px] font-mono text-emerald-400">Open to opportunities</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-heading font-semibold text-text-secondary uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs text-text-muted hover:text-accent transition-colors duration-250 flex items-center gap-1 group"
                >
                  <span className="w-0 group-hover:w-2 h-px bg-accent/60 transition-all duration-250 overflow-hidden" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-heading font-semibold text-text-secondary uppercase tracking-widest mb-5">
              Connect
            </h4>
            <div className="space-y-2.5">
              {[
                { icon: Github, href: siteConfig.links.github, label: "GitHub", sub: "github.com/Harhsa" },
                { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn", sub: "harsha-vardhan-dasari-no1" },
                { icon: Award, href: siteConfig.links.credly, label: "Credly", sub: "Verified badges" },
                { icon: Mail, href: siteConfig.links.email, label: "Email", sub: "dasariharshavardhan2002@gmail.com" },
              ].map(({ icon: Icon, href, label, sub }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-bg-card border border-border flex items-center justify-center text-text-muted group-hover:text-accent group-hover:border-accent/25 transition-all duration-250">
                    <Icon size={13} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors duration-250 block">{label}</span>
                    <span className="text-[10px] text-text-muted truncate block">{sub}</span>
                  </div>
                  <ExternalLink size={10} className="text-text-muted opacity-0 group-hover:opacity-60 transition-opacity ml-auto shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted font-mono">
            © {year} Harsha Vardhan Dasari. All rights reserved.
          </p>
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            Built with <Heart size={10} className="text-accent" /> precision engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
