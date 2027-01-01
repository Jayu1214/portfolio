'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import type { Project, Experience } from '@/data/portfolio';

interface DetailModalProps {
  project?: Project | null;
  experience?: Experience | null;
  onClose: () => void;
}

export function DetailModal({ project, experience, onClose }: DetailModalProps) {
  const isOpen = Boolean(project || experience);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0b0b] p-6 sm:p-9 relative shadow-2xl"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="absolute top-5 right-5 p-2 rounded-full border border-white/12 text-white/60 hover:text-white hover:border-white/35 transition-colors"
            >
              <X size={16} />
            </button>

            {project && (
              <>
                <span className="eyebrow">
                  {project.category} · {project.period}
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-white mt-2 pr-10">
                  {project.title}
                </h2>
                <p className="text-white/65 mt-4 leading-relaxed text-[15px]">
                  {project.longDescription}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <h3 className="eyebrow mb-4">Key Engineering Highlights</h3>
                  <ul className="space-y-3">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/80 leading-relaxed">
                        <CheckCircle2 size={15} className="text-white/55 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md font-mono text-[11px] text-white/75 border border-white/12 bg-white/[0.03]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid"
                  >
                    <Github size={15} />
                    View on GitHub
                    <ArrowUpRight size={14} />
                  </a>
                  <Link href="/contact" onClick={onClose} className="btn-ghost">
                    Discuss this project
                  </Link>
                </div>
              </>
            )}

            {experience && (
              <>
                <div className="flex flex-wrap items-center gap-2.5 pr-10">
                  <span className="eyebrow">{experience.company}</span>
                  {experience.current && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-500/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Current
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-white mt-2 pr-10">
                  {experience.position}
                </h2>
                <p className="font-mono text-xs text-white/50 mt-2">
                  {experience.period} · {experience.location} · {experience.type}
                </p>

                <p className="text-white/70 mt-5 leading-relaxed text-[15px]">
                  {experience.description}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <h3 className="eyebrow mb-4">Responsibilities &amp; Outcomes</h3>
                  <ul className="space-y-3">
                    {experience.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/80 leading-relaxed">
                        <CheckCircle2 size={15} className="text-white/55 mt-0.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md font-mono text-[11px] text-white/75 border border-white/12 bg-white/[0.03]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
