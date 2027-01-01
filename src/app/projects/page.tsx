'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, Shield, Terminal, Network, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { DetailModal } from '@/components/DetailModal';
import { projects, type Project } from '@/data/portfolio';

const CATEGORIES = ['All', 'AI & Security', 'CLI & Automation', 'Networking'] as const;

function CategoryIcon({ category }: { category: Project['category'] }) {
  if (category === 'AI & Security') return <Shield size={18} strokeWidth={1.6} />;
  if (category === 'CLI & Automation') return <Terminal size={18} strokeWidth={1.6} />;
  return <Network size={18} strokeWidth={1.6} />;
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-6 sm:px-10 lg:px-14">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-white/50 hover:text-white mb-10 transition-colors"
          >
            <ArrowLeft size={14} /> Home
          </Link>

          <div className="max-w-3xl mb-12">
            <span className="eyebrow">Engineered Systems</span>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium tracking-[-0.045em] leading-[1.04] text-white mt-3">
              Selected <em className="serif-accent">Projects</em>
            </h1>
            <p className="text-white/55 text-base sm:text-lg mt-5 leading-relaxed max-w-2xl">
              Practical engineering work across LLM AI safety, cross-platform CLI automation,
              and network security packet analysis.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all border ${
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
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(project)}
                className="group surface-panel surface-panel-hover p-7 flex flex-col justify-between min-h-[360px] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/75 group-hover:border-white/40 transition-colors">
                      <CategoryIcon category={project.category} />
                    </div>
                    <span className="font-mono text-[11px] text-white/40 tabular-nums">
                      0{idx + 1} · {project.period}
                    </span>
                  </div>

                  <span className="eyebrow">{project.category}</span>
                  <h2 className="text-xl font-medium tracking-[-0.025em] text-white mt-2 leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-sm text-white/55 mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mt-7 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10.5px] text-white/55 px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.09] text-xs font-mono">
                    <span className="inline-flex items-center gap-1 text-white/80 group-hover:text-white">
                      Inspect case <ArrowUpRight size={13} />
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-white/50 hover:text-white transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <DetailModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
