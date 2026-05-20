"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, MessageSquare, Mail, Award, Zap } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { siteConfig, rotatingTitles } from "@/lib/data";

const BADGE_DATA = [
  { emoji: "🛡️", label: "CEH v12", top: true, right: true },
  { emoji: "🤖", label: "AI/ML", top: false, right: false },
  { emoji: "☁️", label: "AWS", top: false, right: true },
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Typewriter effect
  useEffect(() => {
    const currentTitle = rotatingTitles[titleIndex];
    if (!isDeleting) {
      if (displayText.length < currentTitle.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        }, 60);
      } else {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 28);
      } else {
        timeoutRef.current = setTimeout(() => {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % rotatingTitles.length);
        }, 0);
      }
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayText, isDeleting, titleIndex]);

  // Mouse parallax
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.11, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary glow blobs */}
        <motion.div
          className="absolute top-1/4 -left-32 w-[540px] h-[540px] bg-accent/5 rounded-full blur-[160px]"
          animate={{ x: mousePos.x * -20, y: mousePos.y * -12 }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-cyan/4 rounded-full blur-[200px]"
          animate={{ x: mousePos.x * 16, y: mousePos.y * 10 }}
          transition={{ type: "spring", stiffness: 40, damping: 20 }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.016]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(194,102,45,0.05)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_80%,rgba(59,139,186,0.04)_0%,transparent_60%)]" />
      </div>

      <div className="container-custom relative z-10 px-4 md:px-8 pt-24 pb-16 md:pt-0 md:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen lg:min-h-0 lg:py-28">

          {/* Left — Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-accent/8 text-accent border border-accent/20 shadow-lg shadow-accent/5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                Open to Opportunities
                <span className="ml-0.5 opacity-50">·</span>
                <Zap size={10} className="opacity-70" />
                Available Now
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-heading font-bold leading-[1.06] tracking-tight"
            >
              <span className="text-text-primary">Harsha Vardhan</span>
              <br />
              <span className="gradient-text">Dasari</span>
            </motion.h1>

            {/* Rotating title */}
            <motion.div variants={itemVariants} className="mt-4 h-9 flex items-center">
              <span className="text-base md:text-lg text-text-secondary font-mono">
                <span className="text-accent/55">{">"}</span>{" "}
                <span>{displayText}</span>
                <span className="animate-pulse text-accent ml-0.5 font-light">|</span>
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-[0.9rem] md:text-[0.95rem] text-text-muted leading-[1.75] max-w-[520px]"
            >
              Building{" "}
              <span className="text-text-secondary">secure AI-powered systems</span>,
              scalable backend architectures, and intelligent engineering solutions
              that actually work in production.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
              </a>
              <a
                href={siteConfig.links.email}
                className="btn-secondary"
              >
                <MessageSquare size={13} />
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={13} />
                Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="mt-8 flex items-center gap-3 flex-wrap">
              {[
                { icon: Github, href: siteConfig.links.github, label: "GitHub" },
                { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn" },
                { icon: Award, href: siteConfig.links.credly, label: "Credly" },
                { icon: Mail, href: siteConfig.links.email, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl bg-bg-card border border-border text-text-muted hover:text-accent hover:border-accent/30 hover:bg-bg-elevated transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon size={15} />
                </a>
              ))}
              <div className="h-4 w-px bg-border mx-1" />
              <span className="text-[11px] text-text-muted font-mono tracking-wide">
                CEH · AWS · ML Engineer
              </span>
            </motion.div>
          </motion.div>

          {/* Right — Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Animated glow rings */}
              <div className="absolute inset-0 bg-accent/6 rounded-3xl blur-[100px] scale-75" />
              <div className="absolute inset-0 bg-cyan/4 rounded-3xl blur-[120px] scale-90 translate-x-8" />

              {/* Image container */}
              <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[400px] lg:h-[400px] xl:w-[440px] xl:h-[440px]">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/18 via-transparent to-cyan/12 p-px">
                  <div className="w-full h-full rounded-2xl bg-bg-primary overflow-hidden">
                    <Image
                      src="/images/harsha-profile-pic.png"
                      alt="Harsha Vardhan Dasari — Security-Focused AI Engineer"
                      fill
                      className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                      priority
                    />
                    {/* Image overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/25 to-transparent opacity-75" />
                    <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/35 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Floating badges */}
                {BADGE_DATA.map((badge, i) => (
                  <motion.div
                    key={badge.label}
                    animate={{ y: [0, i % 2 === 0 ? -7 : 7, 0] }}
                    transition={{ duration: 3.5 + i * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
                    className={`absolute w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-2xl bg-bg-card border border-border flex flex-col items-center justify-center shadow-2xl gap-1 glass-card ${
                      badge.top
                        ? "-top-4 " + (badge.right ? "-right-4" : "-left-4")
                        : "-bottom-4 " + (badge.right ? "-right-4" : "-left-4")
                    }`}
                  >
                    <span className="text-xl">{badge.emoji}</span>
                    <span className="text-[9px] font-mono text-text-muted">{badge.label}</span>
                  </motion.div>
                ))}

                {/* Deployment status chip */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border border-emerald-500/25 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                  <span className="text-[10px] font-mono text-emerald-400 tracking-wide">4 Live Deployments</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[9px] text-text-muted tracking-[0.25em] uppercase font-mono">Scroll</span>
          <ArrowDown size={11} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
