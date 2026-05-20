"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Github } from "@/components/icons";

const GithubIcon = Github;
import { projects } from "@/lib/data";

const STATUS_CONFIG = {
  live: { label: "● Live", className: "status-live" },
  building: { label: "◐ Building", className: "status-building" },
  github: { label: "◈ GitHub", className: "status-github" },
};

const FILTER_OPTIONS = ["All", "AI/ML", "Cybersecurity", "Data Science", "Computer Vision"];

function ProjectCard({ project, index, isInView }: {
  project: typeof projects[0];
  index: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const statusConfig = STATUS_CONFIG[project.liveStatus as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.github;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl bg-bg-card border border-border hover:border-accent/25 overflow-hidden transition-all duration-400 flex flex-col"
      style={{
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(194,102,45,0.1)" : "none",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transitionProperty: "transform, box-shadow, border-color",
        transitionDuration: "350ms",
      }}
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className={`object-cover transition-transform duration-700 ${hovered ? "scale-[1.06]" : "scale-100"}`}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/60 to-transparent" />
        {/* Accent glow on hover */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent transition-opacity duration-400"
          style={{ opacity: hovered ? 1 : 0 }}
        />

        {/* Top row: category + status */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-bg-primary/80 backdrop-blur-sm text-accent border border-accent/20 truncate">
            {project.category}
          </span>
          <span className={statusConfig.className}>
            {statusConfig.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-[0.95rem] font-heading font-semibold text-text-primary group-hover:text-accent transition-colors duration-300 leading-snug">
          {project.title}
        </h3>

        <p className="mt-2 text-xs text-text-muted leading-relaxed line-clamp-3 flex-1">
          {project.shortDescription}
        </p>

        {/* Engineering metrics */}
        {project.metrics && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.metrics.map((m) => (
              <span key={m} className="metric-pill">{m}</span>
            ))}
          </div>
        )}

        {/* Stack pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
          {project.stack.length > 5 && (
            <span className="tech-pill">+{project.stack.length - 5}</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-4 flex items-center gap-2">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-medium rounded-xl bg-accent/12 text-accent border border-accent/22 hover:bg-accent/22 hover:border-accent/40 transition-all duration-300"
            >
              <ExternalLink size={11} />
              Live Demo
            </a>
          ) : (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-medium rounded-xl bg-bg-elevated text-text-secondary border border-border hover:border-border-hover hover:text-text-primary transition-all duration-300"
            >
              <GithubIcon size={11} />
              GitHub Repository
            </a>
          )}

          {project.demo && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-bg-elevated border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-all duration-300"
              title="View on GitHub"
            >
              <Github size={13} />
            </a>
          )}
        </div>
      </div>

      {/* Subtle inner glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-400"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(194,102,45,0.04) 0%, transparent 70%)",
          opacity: hovered ? 1 : 0,
        }}
      />
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "AI/ML") return p.category.toLowerCase().includes("ai") || p.category.toLowerCase().includes("ml") || p.category.toLowerCase().includes("nlp");
    if (activeFilter === "Cybersecurity") return p.category.toLowerCase().includes("cyber") || p.category.toLowerCase().includes("security");
    if (activeFilter === "Data Science") return p.category.toLowerCase().includes("data") || p.category.toLowerCase().includes("analytics") || p.category.toLowerCase().includes("fintech");
    if (activeFilter === "Computer Vision") return p.category.toLowerCase().includes("vision");
    return true;
  });

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-[700px] h-[700px] bg-accent/3 rounded-full blur-[250px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="container-custom relative z-10 px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="section-label">{"// Featured Work"}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-text-primary">
            Project Showcase
          </h2>
          <p className="mt-3 text-sm text-text-muted max-w-xl leading-relaxed">
            Production-grade systems built with real engineering — from live AI apps to
            cybersecurity automation tools.
          </p>
          <div className="mt-4 w-12 h-px bg-accent/50" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium font-mono transition-all duration-250 border ${
                activeFilter === f
                  ? "bg-accent/15 text-accent border-accent/35 shadow-lg shadow-accent/8"
                  : "bg-bg-card text-text-muted border-border hover:border-border-hover hover:text-text-secondary"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-text-muted font-mono">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </span>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* View All on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Harhsa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition-all duration-300 text-sm hover:-translate-y-0.5"
          >
            <Github size={14} />
            View All Projects on GitHub
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
