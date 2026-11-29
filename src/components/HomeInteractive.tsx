'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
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
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Copy,
  CheckCircle2,
  Shield,
  Cpu,
  Layers,
  X,
  ArrowUp,
} from 'lucide-react';

const FOCUS_TABS = [
  {
    id: 'wfm',
    label: 'Solution Consulting & WFM',
    icon: Briefcase,
    headline: 'Aligning Enterprise Workforce Strategy with SaaS Capabilities',
    summary:
      'At UKG, I bridge business discovery with Workforce Management technology — partnering with stakeholders to uncover operational bottlenecks and communicate clear, scalable solution approaches.',
    points: [
      'Requirements discovery & stakeholder alignment',
      'Workforce Management (WFM) business use cases',
      'Cross-functional collaboration for customer outcomes',
    ],
  },
  {
    id: 'ai',
    label: 'AI Safety & Data Science',
    icon: Cpu,
    headline: 'Building Predictive Models & Responsible LLM Guardrails',
    summary:
      'From forecasting crude oil production at ONGC to building The Shield LLM safety layer, I apply Python, machine learning, and prompt engineering to deliver reliable data-driven systems.',
    points: [
      'LLM content filtering, threat detection & safety classifiers',
      'Operational ML forecasting & management visualizations',
      'Generative AI application architecture (Infosys Springboard)',
    ],
  },
  {
    id: 'sec',
    label: 'Cybersecurity & Systems',
    icon: Shield,
    headline: 'Securing Networks & Automating Cross-Platform Tooling',
    summary:
      'Grounded in Google Cybersecurity and Cisco Networking certifications, I analyze Wireshark packet captures, design VLAN/router topologies, and build resilient cross-platform Python CLIs.',
    points: [
      'Wireshark PCAP anomaly investigation & threat documentation',
      'Cross-platform CLI engineering (95% install success rate)',
      'Cisco Packet Tracer enterprise routing, VLANs & security',
    ],
  },
] as const;

const PROJECT_CATS = ['All', 'AI & Security', 'CLI & Automation', 'Networking'] as const;

export const HomeInteractive = () => {
  const [activeFocus, setActiveFocus] = useState<string>('wfm');
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  const currentFocus = FOCUS_TABS.find((t) => t.id === activeFocus) || FOCUS_TABS[0];
  const filteredProjects =
    projectFilter === 'All' ? projects : projects.filter((p) => p.category === projectFilter);
  const filteredSkills =
    skillFilter === 'all' ? skillGroups : skillGroups.filter((s) => s.id === skillFilter);

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => toast.success(`${label} copied to clipboard!`))
      .catch(() => toast.error(`Could not copy ${label}`));
  };

  return (
    <>
      {/* 01 // ABOUT SECTION (Same centered layout + Interactive Focus Switcher) */}
      <section
        id="about"
        className="py-24 bg-gradient-to-br from-card/40 via-background/85 to-muted/20 relative"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              01 // Profile
            </span>
            <h2 className="text-4xl font-bold mt-2 text-gradient">About Me</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              I&apos;m <strong className="text-foreground">{profile.name}</strong>, a{' '}
              <strong className="text-foreground">
                Solution Consultant specializing in Workforce Management (WFM) at UKG
              </strong>
              , having progressed from intern to full-time consultant.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              With a B.Tech in Computer Science from{' '}
              <strong className="text-foreground">
                Symbiosis Institute of Technology, Pune
              </strong>{' '}
              and prior internships at <strong className="text-foreground">ONGC</strong>,{' '}
              <strong className="text-foreground">Infosys Springboard</strong>, and{' '}
              <strong className="text-foreground">Cisco Networking Academy</strong>, I combine
              enterprise SaaS consulting with hands-on strength in data analytics, machine
              learning, LLM safety, and cybersecurity.
            </p>

            {/* Quick Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="card card-hover p-5 text-left">
                <h3 className="text-xs font-mono uppercase text-primary mb-1">Current Role</h3>
                <p className="font-semibold text-sm">Solution Consultant, UKG</p>
              </div>
              <div className="card card-hover p-5 text-left">
                <h3 className="text-xs font-mono uppercase text-primary mb-1">Domain</h3>
                <p className="font-semibold text-sm">Workforce Management (SaaS)</p>
              </div>
              <div className="card card-hover p-5 text-left">
                <h3 className="text-xs font-mono uppercase text-primary mb-1">Education</h3>
                <p className="font-semibold text-sm">B.Tech CS · CGPA 7.2/10</p>
              </div>
              <div className="card card-hover p-5 text-left">
                <h3 className="text-xs font-mono uppercase text-primary mb-1">Location</h3>
                <p className="font-semibold text-sm">Pune, Maharashtra, India</p>
              </div>
            </div>

            {/* Creative Interactive Focus Switcher */}
            <div className="pt-8 text-left">
              <div className="flex flex-wrap justify-center gap-2.5 mb-5">
                {FOCUS_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeFocus === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFocus(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-all ${
                        active
                          ? 'bg-primary text-primary-foreground border-primary shadow-md'
                          : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      <Icon size={15} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFocus.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="card p-6 sm:p-7 border-primary/30"
                >
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-primary mb-2">
                    <Layers size={14} /> Interactive Pillar Spotlight
                  </div>
                  <h3 className="text-xl font-bold mb-2">{currentFocus.headline}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                    {currentFocus.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {currentFocus.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 border border-border text-xs sm:text-sm"
                      >
                        <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 02 // EXPERIENCE SECTION (Same layout + clickable quick-view modal) */}
      <section id="experience" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                02 // Career Trajectory
              </span>
              <h2 className="text-4xl font-bold mt-2 text-gradient">Professional Experience</h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View Full Interactive Timeline <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-6">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                onClick={() => setSelectedExp(exp)}
                className={`card card-hover p-6 sm:p-8 cursor-pointer ${
                  exp.current ? 'border-primary/45 shadow-lg' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider mb-1">
                      <Briefcase size={14} />
                      <span>{exp.company}</span>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold">{exp.position}</h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="inline-block px-3 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">
                      {exp.period}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{exp.type}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-5 text-sm sm:text-base text-muted-foreground">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-primary mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-primary">Click for details →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // PROJECTS SECTION (Same 3-column grid + interactive category filter & modal) */}
      <section
        id="projects"
        className="py-24 bg-gradient-to-br from-primary/5 via-background/80 to-secondary/10 relative"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                03 // Engineered Systems
              </span>
              <h2 className="text-4xl font-bold mt-2 text-gradient">Featured Projects</h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Explore All Projects <ArrowRight size={16} />
            </Link>
          </div>

          {/* Interactive Project Filter */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {PROJECT_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setProjectFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                  projectFilter === cat
                    ? 'bg-primary text-primary-foreground border-primary font-semibold'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="card card-hover p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-primary uppercase">{proj.category}</span>
                    <span className="text-xs font-mono text-muted-foreground">{proj.period}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{proj.title}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border text-xs font-mono">
                    <span className="text-primary font-semibold">Inspect Details →</span>
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // SKILLS ARSENAL (Same 2x2 grid + interactive domain filter tabs) */}
      <section id="skills" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              04 // Capabilities
            </span>
            <h2 className="text-4xl font-bold mt-2 text-gradient">
              Technical &amp; Consulting Skills
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => setSkillFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                skillFilter === 'all'
                  ? 'bg-primary text-primary-foreground border-primary font-semibold'
                  : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
              }`}
            >
              All Domains
            </button>
            {skillGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSkillFilter(g.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                  skillFilter === g.id
                    ? 'bg-primary text-primary-foreground border-primary font-semibold'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {g.title.split('&')[0].trim()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSkills.map((group) => (
              <div key={group.id} className="card card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Code2 size={18} className="text-primary" />
                    <h3 className="text-lg font-bold">{group.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-primary">
                    {group.items.length} skills
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md bg-muted/60 border border-border text-sm hover:border-primary/60 hover:text-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // EDUCATION & CERTIFICATIONS (Same 2-column layout) */}
      <section
        id="education"
        className="py-24 bg-gradient-to-br from-card/35 via-background/85 to-muted/20 relative"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                05 // Credentials
              </span>
              <h2 className="text-4xl font-bold mt-2 text-gradient">
                Education, Certifications &amp; Service
              </h2>
            </div>
            <Link
              href="/education"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View Academic Details <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-primary flex items-center gap-2">
                <GraduationCap size={16} /> Academic Foundation
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="card card-hover p-6">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                    <h4 className="text-lg font-bold">
                      {edu.degree} — {edu.field}
                    </h4>
                    <span className="text-xs font-mono text-primary">{edu.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                  <span className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-mono font-semibold">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-primary flex items-center gap-2">
                <Award size={16} /> Certifications &amp; Service
              </h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="card card-hover p-6">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                    <h4 className="text-lg font-bold">{cert.name}</h4>
                    <span className="text-xs font-mono text-primary">{cert.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                  <p className="text-xs font-mono text-foreground/80">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 // CONTACT SECTION (Same centered layout + one-click Copy buttons) */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-primary">
            06 // Get In Touch
          </span>
          <h2 className="text-4xl font-bold mt-2 mb-4 text-gradient">Let&apos;s Connect</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            Open to conversations around Workforce Management, Enterprise SaaS consulting, AI
            safety, and impactful technology collaborations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="card card-hover p-6 flex flex-col items-center">
              <Mail className="w-7 h-7 text-primary mb-3" />
              <h3 className="font-bold text-primary mb-1">Email</h3>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-muted-foreground hover:text-primary mb-3"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'Email')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Copy size={12} /> Copy Email
              </button>
            </div>

            <div className="card card-hover p-6 flex flex-col items-center">
              <Phone className="w-7 h-7 text-primary mb-3" />
              <h3 className="font-bold text-primary mb-1">Phone</h3>
              <a
                href={`tel:${profile.phone.replace(/-/g, '')}`}
                className="text-sm text-muted-foreground hover:text-primary mb-3"
              >
                {profile.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'Phone')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Copy size={12} /> Copy Phone
              </button>
            </div>

            <div className="card card-hover p-6 flex flex-col items-center justify-center">
              <MapPin className="w-7 h-7 text-primary mb-3" />
              <h3 className="font-bold text-primary mb-1">Location</h3>
              <p className="text-sm text-muted-foreground">{profile.location}</p>
            </div>
          </div>

          <div className="flex justify-center space-x-5 mb-8">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-12 h-12 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <Link
            href="/contact"
            className="btn-primary animate-pulse-glow inline-flex items-center gap-2"
          >
            Open Contact Form <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 px-6 text-xs font-mono text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {profile.name} · Solution Consultant (WFM &amp; SaaS)</span>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-primary">
            Back to Top <ArrowUp size={14} />
          </a>
        </div>
      </footer>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card max-w-2xl w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
              <span className="text-xs font-mono uppercase text-primary">
                {selectedProject.category} · {selectedProject.period}
              </span>
              <h2 className="text-2xl font-bold mt-1 mb-3">{selectedProject.title}</h2>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {selectedProject.longDescription}
              </p>
              <h3 className="text-xs font-mono uppercase text-primary mb-3">
                Key Engineering Highlights
              </h3>
              <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm"
                >
                  <Github size={16} /> View GitHub
                </a>
                <Link
                  href="/contact"
                  onClick={() => setSelectedProject(null)}
                  className="btn-secondary text-sm"
                >
                  Discuss This Project
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPERIENCE DETAIL MODAL */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card max-w-2xl w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedExp(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
              <span className="text-xs font-mono uppercase text-primary">{selectedExp.company}</span>
              <h2 className="text-2xl font-bold mt-1 mb-1">{selectedExp.position}</h2>
              <p className="text-xs font-mono text-muted-foreground mb-5">
                {selectedExp.period} · {selectedExp.location} · {selectedExp.type}
              </p>
              <p className="text-muted-foreground mb-5">{selectedExp.description}</p>
              <h3 className="text-xs font-mono uppercase text-primary mb-3">
                Responsibilities &amp; Outcomes
              </h3>
              <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                {selectedExp.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {selectedExp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
