'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { experiences, type Experience } from '@/data/portfolio';
import { ArrowLeft, Calendar, MapPin, Briefcase, CheckCircle2, X } from 'lucide-react';

export default function ExperiencePage() {
  const [selected, setSelected] = useState<Experience | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Career Trajectory
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-2 mb-4 text-gradient">
              Professional Experience
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              From data science, machine learning, and network systems internships to full-time
              Workforce Management Solution Consulting at UKG.
            </p>
          </div>

          <div className="relative border-l-2 border-primary/30 pl-6 sm:pl-10 space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setSelected(exp)}
                className={`card p-6 sm:p-8 relative cursor-pointer transition-all hover:border-primary/50 ${
                  exp.current ? 'border-primary/50 shadow-lg' : ''
                }`}
              >
                <span
                  className={`absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full border-2 border-primary ${
                    exp.current ? 'bg-primary shadow-md' : 'bg-background'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-primary mb-1">
                      <Briefcase size={14} />
                      <span>{exp.company}</span>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Current Role
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold">{exp.position}</h2>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary/10 text-primary">
                      <Calendar size={13} /> {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {exp.location} · {exp.type}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm sm:text-base mb-4">{exp.description}</p>

                <ul className="space-y-2 mb-5 text-sm text-muted-foreground">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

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
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card max-w-2xl w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>

              <span className="text-xs font-mono uppercase text-primary">{selected.company}</span>
              <h2 className="text-2xl font-bold mt-1 mb-2">{selected.position}</h2>
              <p className="text-xs font-mono text-muted-foreground mb-5">
                {selected.period} · {selected.location} · {selected.type}
              </p>

              <p className="text-muted-foreground mb-5">{selected.description}</p>

              <h3 className="text-xs font-mono uppercase text-primary mb-3">
                Key Responsibilities &amp; Impact
              </h3>
              <ul className="space-y-2.5 mb-6 text-sm text-muted-foreground">
                {selected.responsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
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
    </div>
  );
}
