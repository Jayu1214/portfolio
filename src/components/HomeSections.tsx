'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  Shield,
  Terminal,
  Network,
} from 'lucide-react';
import {
  profile,
  experiences,
  projects,
  education,
  skillGroups,
  certifications,
  type Project,
  type Experience,
} from '@/data/portfolio';
import { DetailModal } from './DetailModal';

const PROJECT_CATEGORIES = ['All', 'AI & Security', 'CLI & Automation', 'Networking'] as const;

function ProjectCategoryIcon({ category }: { category: Project['category'] }) {
  if (category === 'AI & Security') return <Shield size={18} strokeWidth={1.6} />;
  if (category === 'CLI & Automation') return <Terminal size={18} strokeWidth={1.6} />;
  return <Network size={18} strokeWidth={1.6} />;
}

export function HomeSections() {
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === projectFilter);

  const copyValue = (val: string, key: string, label: string) => {
    navigator.clipboard
      .writeText(val)
      .then(() => {
        setCopiedKey(key);
        toast.success(`${label} copied`);
        setTimeout(() => setCopiedKey(null), 1800);
      })
      .catch(() => toast.error(`Could not copy ${label}`));
  };

  return (
    <>
      {/* 02 / EXPERIENCE — Hairline Architectural Ledger */}
      <section id="experience" className="py-24 sm:py-32 bg-black border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="eyebrow">02 / Career Trajectory</span>
              <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium tracking-[-0.04em] leading-[1.06] text-white mt-3">
                Professional <em className="serif-accent">Experience</em>
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
            >
              <span>Full timeline</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border-t border-white/[0.12]">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedExp(exp)}
                className="group border-b border-white/[0.12] py-8 sm:py-10 cursor-pointer grid grid-cols-1 lg:grid-cols-[200px_1fr_auto] gap-4 lg:gap-10 items-start transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-white/50 tabular-nums">
                    {exp.period}
                  </span>
                  <span className="text-xs text-white/35">{exp.type} · {exp.location}</span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <span className="text-sm font-medium text-white/75">{exp.company}</span>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-emerald-400 border border-emerald-500/30 bg-emerald-500/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.025em] text-white group-hover:text-white transition-colors">
                    {exp.position}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-white/55 mt-2 max-w-2xl leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="flex items-center justify-end lg:pt-2">
                  <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/55 group-hover:text-black group-hover:bg-white group-hover:border-white transition-all duration-300">
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / SELECTED WORK — Numbered Editorial Cards */}
      <section id="projects" className="py-24 sm:py-32 bg-[#050505] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow">03 / Engineered Systems</span>
              <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium tracking-[-0.04em] leading-[1.06] text-white mt-3">
                Selected <em className="serif-accent">Work</em>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
            >
              <span>All projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Minimal Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-12">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = projectFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                    active
                      ? 'bg-white text-black border-white font-medium'
                      : 'bg-transparent text-white/55 border-white/15 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group surface-panel surface-panel-hover p-7 flex flex-col justify-between min-h-[340px] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/75 group-hover:border-white/40 transition-colors">
                      <ProjectCategoryIcon category={project.category} />
                    </div>
                    <span className="font-mono text-[11px] text-white/40 tabular-nums">
                      0{idx + 1} / {project.year}
                    </span>
                  </div>

                  <span className="eyebrow">{project.category}</span>
                  <h3 className="text-xl font-medium tracking-[-0.025em] text-white mt-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/55 mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.09] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10.5px] text-white/50 px-2 py-0.5 rounded bg-white/[0.04]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} on GitHub`}
                    className="text-white/50 hover:text-white transition-colors"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / CAPABILITIES — Borderless Typographic Matrix */}
      <section id="skills" className="py-24 sm:py-32 bg-black border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-14">
            <span className="eyebrow">04 / Capabilities</span>
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium tracking-[-0.04em] leading-[1.06] text-white mt-3">
              Technical &amp; Consulting <em className="serif-accent">Stack</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 border-t border-white/[0.12] pt-10">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45 mb-5">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] text-white/80 hover:text-white transition-colors border-b border-white/[0.06] pb-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / EDUCATION & CERTIFICATIONS — Asymmetric 2-Column Split */}
      <section id="education" className="py-24 sm:py-32 bg-[#050505] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="eyebrow">05 / Credentials</span>
              <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium tracking-[-0.04em] leading-[1.06] text-white mt-3">
                Education &amp; <em className="serif-accent">Certifications</em>
              </h2>
            </div>
            <Link
              href="/education"
              className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
            >
              <span>Academic details</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Academic */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45 mb-6">
                Academic Foundation
              </h3>
              <div className="divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
                {education.map((edu) => (
                  <div key={edu.id} className="py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="text-lg font-medium text-white">
                        {edu.degree} — {edu.field}
                      </h4>
                      <span className="font-mono text-xs text-white/45">{edu.period}</span>
                    </div>
                    <p className="text-sm text-white/60">{edu.institution}</p>
                    <p className="font-mono text-xs text-white/80 mt-3">{edu.score}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45 mb-6">
                Certifications &amp; Service
              </h3>
              <div className="divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
                {certifications.map((cert) => (
                  <div key={cert.id} className="py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-lg font-medium text-white">{cert.name}</h4>
                      <span className="font-mono text-xs text-white/45">{cert.period}</span>
                    </div>
                    <p className="text-sm text-white/60">{cert.issuer}</p>
                    <p className="text-xs text-white/45 mt-2">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 / CLOSING CTA — Giant Editorial Statement */}
      <section id="contact" className="py-28 sm:py-36 lg:py-44 bg-black relative overflow-hidden">
        {/* Subtle ambient top light */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(255,255,255,0.065), transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center">
          <span className="eyebrow">06 / Get In Touch</span>
          <h2 className="text-[clamp(2.4rem,6vw,4.8rem)] font-medium tracking-[-0.045em] leading-[1.04] text-white mt-5">
            Let&apos;s build something <em className="serif-accent">remarkable.</em>
          </h2>
          <p className="text-[15.5px] sm:text-[17px] text-[#9a9a9a] max-w-xl mx-auto mt-6 leading-relaxed">
            Open to conversations on Workforce Management, Enterprise SaaS consulting,
            AI safety, and thoughtful engineering collaborations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
            <Link href="/contact" className="btn-solid w-full sm:w-auto !h-[46px] !px-7">
              <span>Start a conversation</span>
              <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              onClick={() => copyValue(profile.email, 'email', 'Email')}
              className="btn-ghost w-full sm:w-auto !h-[46px] !px-6"
            >
              {copiedKey === 'email' ? <Check size={15} /> : <Copy size={14} />}
              <span>{copiedKey === 'email' ? 'Copied' : profile.email}</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/65 hover:text-white hover:border-white/45 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/65 hover:text-white hover:border-white/45 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Jay Trivedi"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/65 hover:text-white hover:border-white/45 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </section>

      <DetailModal
        project={selectedProject}
        experience={selectedExp}
        onClose={() => {
          setSelectedProject(null);
          setSelectedExp(null);
        }}
      />
    </>
  );
}
