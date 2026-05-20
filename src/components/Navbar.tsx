"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { navItems, siteConfig } from "@/lib/data";

const SECTIONS = navItems.map((i) => i.href.replace("#", ""));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 48);
    const mid = window.scrollY + window.innerHeight / 2.5;
    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      const el = document.getElementById(SECTIONS[i]);
      if (el && el.offsetTop <= mid) {
        setActive(SECTIONS[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    const t = setTimeout(handleScroll, 0);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(t);
    };
  }, [handleScroll]);

  const close = () => setOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-strong shadow-2xl shadow-black/40" : "bg-transparent"
        }`}
      >
        <div className="container-custom flex items-center justify-between h-15 md:h-17 px-4 md:px-8" style={{ height: "60px" }}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group" aria-label="Home">
            <div className="relative w-9 h-9 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/45 transition-all duration-300 overflow-hidden">
              <span className="text-accent font-heading font-bold text-sm relative z-10">H</span>
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-heading font-semibold text-text-primary text-sm tracking-wide">
                Harsha<span className="text-accent">.</span>
              </span>
              <span className="text-[9px] text-text-muted font-mono tracking-wider flex items-center gap-1">
                <Terminal size={7} className="text-accent/70" />
                AI · Security
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = active === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm transition-colors duration-300 group ${
                    isActive ? "text-text-primary" : "text-text-muted hover:text-text-secondary"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-3/4 opacity-100" : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-60"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg text-text-muted border border-border hover:text-text-primary hover:border-border-hover transition-all duration-300"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="btn-primary text-xs px-4 py-2"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card transition-all duration-200"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={20} />
                </motion.span>
              ) : (
                <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={20} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg-primary/96 backdrop-blur-2xl"
          >
            <div className="flex flex-col items-center justify-center min-h-screen gap-2 px-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.055 }}
                  onClick={close}
                  className={`text-2xl font-heading font-medium transition-colors duration-200 py-2 ${
                    active === item.href.replace("#", "")
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: navItems.length * 0.055 }}
                className="mt-8 flex gap-3 w-full max-w-xs"
              >
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex-1 text-center py-3 text-sm font-medium rounded-xl border border-border text-text-secondary hover:border-border-hover hover:text-text-primary transition-all"
                >
                  GitHub
                </a>
                <a
                  href="#contact"
                  onClick={close}
                  className="flex-1 text-center py-3 text-sm font-medium rounded-xl bg-accent text-white hover:bg-accent-light transition-colors"
                >
                  Hire Me
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
