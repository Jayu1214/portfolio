'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { projects, type Project } from '@/data/portfolio';
import { ArrowLeft, Github, Shield, Terminal, Network, CheckCircle2, X } from 'lucide-react';

const CATEGORIES = ['All', 'AI & Security', 'CLI & Automation', 'Networking'] as const;

function CategoryIcon({ category }: { category: Project['category'] }) {
  if (category === 'AI & Security') return <Shield size={20} className="text-primary" />;
  if (category === 'CLI & Automation') return <Terminal size={20} className="text-primary" />;
  return <Network size={20} className="text-primary" />;
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Engineered Systems
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-2 mb-4 text-gradient">
              Featured Projects
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Practical engineering work across LLM AI safety, cross-platform CLI automation, and
              network security packet analysis.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-md text-xs font-mono transition-all border ${
                  filter === cat
                    ? 'bg-primary text-primary-foreground border-primary font-semibold'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => setSelected(project)}
                className="card card-hover p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-primary/10">
                      <CategoryIcon category={project.category} />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
                  </div>

                  <span className="text-xs font-mono uppercase text-primary">
                    {project.category}
                  </span>
                  <h2 className="text-xl font-bold mt-1 mb-3">{project.title}</h2>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs font-mono text-primary font-semibold">
                      Inspect Details →
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      {/* Project Modal */}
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

              <span className="text-xs font-mono uppercase text-primary">
                {selected.category} · {selected.period}
              </span>
              <h2 className="text-2xl font-bold mt-1 mb-4">{selected.title}</h2>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {selected.longDescription}
              </p>

              <h3 className="text-xs font-mono uppercase text-primary mb-3">
                Key Engineering Highlights
              </h3>
              <ul className="space-y-2.5 mb-6 text-sm text-muted-foreground">
                {selected.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {selected.technologies.map((tech) => (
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
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 text-sm"
                >
                  <Github size={16} /> View GitHub Profile
                </a>
                <Link
                  href="/contact"
                  onClick={() => setSelected(null)}
                  className="btn-secondary inline-flex items-center gap-2 text-sm"
                >
                  Discuss This Project
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
