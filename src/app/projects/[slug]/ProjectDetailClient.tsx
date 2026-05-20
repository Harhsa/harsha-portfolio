"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Shield,
  Layers,
  AlertTriangle,
  Lightbulb,
  Workflow,
} from "lucide-react";
import { Github } from "@/components/icons";

interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  tags: string[];
  stack: string[];
  image: string;
  github: string;
  demo: string | null;
  challenges: string[];
  architecture: string;
  security: string[];
  future: string[];
}

export default function ProjectDetailClient({
  project,
}: {
  project: Project;
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero section */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-bg-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/50 to-transparent" />

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 z-10"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container-custom">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block px-3 py-1 text-xs font-mono rounded-full bg-accent/10 text-accent border border-accent/20 mb-4"
            >
              {project.category}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-5xl font-heading font-bold text-text-primary"
            >
              {project.title}
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-custom px-4 md:px-8 py-12"
      >
        {/* Tags and links */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-3 mb-10"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-mono rounded-lg bg-bg-card text-text-muted border border-border"
            >
              {tag}
            </span>
          ))}
          <div className="flex-1" />
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition-all text-sm"
          >
            <Github size={14} />
            Source Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all text-sm"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="mb-12">
          <p className="text-text-secondary leading-relaxed text-lg max-w-3xl">
            {project.fullDescription}
          </p>
        </motion.div>

        {/* Grid sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Architecture */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-xl bg-bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Workflow size={18} className="text-accent" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Architecture
              </h2>
            </div>
            <div className="p-4 rounded-lg bg-bg-elevated border border-border font-mono text-xs text-text-secondary leading-relaxed">
              {project.architecture.split("→").map((step, i, arr) => (
                <span key={i}>
                  <span className="text-accent">{step.trim()}</span>
                  {i < arr.length - 1 && (
                    <span className="text-text-muted mx-2">→</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-xl bg-bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Layers size={18} className="text-accent" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Tech Stack
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-bg-elevated text-text-secondary border border-border hover:border-accent/30 hover:text-accent transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Challenges */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-xl bg-bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <AlertTriangle size={18} className="text-amber-400" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Challenges
              </h2>
            </div>
            <ul className="space-y-3">
              {project.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2 text-sm text-text-muted"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400/50 shrink-0" />
                  {challenge}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Security */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-xl bg-bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Shield size={18} className="text-emerald-400" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Security Implementation
              </h2>
            </div>
            <ul className="space-y-3">
              {project.security.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-text-muted"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400/50 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Future */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 p-6 rounded-xl bg-bg-card border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                <Lightbulb size={18} className="text-cyan" />
              </div>
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Future Improvements
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.future.map((item) => (
                <div
                  key={item}
                  className="p-3 rounded-lg bg-bg-elevated border border-border text-sm text-text-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Back to projects */}
        <motion.div variants={itemVariants} className="mt-12 text-center">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-accent hover:border-accent/20 transition-all text-sm"
          >
            <ArrowLeft size={14} />
            Back to All Projects
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
