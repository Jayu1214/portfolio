'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  profile,
  experiences,
  projects,
  skillGroups,
  certifications,
} from '@/data/portfolio';
import { Terminal, X, ArrowUpRight, Copy, CornerDownLeft } from 'lucide-react';

interface TermLine {
  type: 'command' | 'output' | 'hint';
  content: string;
}

const QUICK_COMMANDS = [
  'whoami',
  'experience',
  'projects',
  'skills',
  'certs',
  'contact',
  'clear',
] as const;

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    {
      type: 'hint',
      content: 'Type a command (whoami, experience, projects, skills, certs, contact, clear) or jump to any page.',
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = '';
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([{ type: 'hint', content: 'Cleared. Pick a quick command below or type help.' }]);
      return;
    }

    const next: TermLine[] = [{ type: 'command', content: `$ ${raw.trim()}` }];

    if (cmd === 'help') {
      next.push({
        type: 'output',
        content: 'Commands: whoami | experience | projects | skills | certs | contact | clear',
      });
    } else if (cmd === 'whoami') {
      next.push({ type: 'output', content: `${profile.name} — ${profile.role}` });
      next.push({ type: 'output', content: `${profile.location} · B.Tech CS, Symbiosis Institute of Technology` });
    } else if (cmd === 'experience') {
      experiences.forEach((e) =>
        next.push({ type: 'output', content: `${e.company} — ${e.position} (${e.period})` })
      );
    } else if (cmd === 'projects') {
      projects.forEach((p) =>
        next.push({ type: 'output', content: `${p.title} (${p.period}) — ${p.technologies.slice(0, 3).join(', ')}` })
      );
    } else if (cmd === 'skills') {
      skillGroups.forEach((g) =>
        next.push({ type: 'output', content: `[${g.title}] ${g.items.join(', ')}` })
      );
    } else if (cmd === 'certs') {
      certifications.forEach((c) =>
        next.push({ type: 'output', content: `${c.name} — ${c.issuer} (${c.period})` })
      );
    } else if (cmd === 'contact') {
      next.push({ type: 'output', content: `Email: ${profile.email}` });
      next.push({ type: 'output', content: `Phone: ${profile.phone}` });
      next.push({ type: 'output', content: `LinkedIn: ${profile.linkedin}` });
    } else {
      next.push({ type: 'hint', content: `Unknown command: '${raw.trim()}'. Try 'help'.` });
    }

    setLines((prev) => [...prev, ...next]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const copyEmail = () => {
    navigator.clipboard
      .writeText(profile.email)
      .then(() => toast.success('Email copied to clipboard'))
      .catch(() => toast.error('Could not copy email'));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0a0a0a]/95 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette and Interactive Shell"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Terminal size={14} className="text-white/60" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
                  jay-trivedi — shell &amp; quick nav
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-md text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            {/* Quick Navigation Strip */}
            <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 mr-1">
                Go to
              </span>
              {[
                { label: 'Home', href: '/' },
                { label: 'Experience', href: '/experience' },
                { label: 'Projects', href: '/projects' },
                { label: 'Education', href: '/education' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => go(item.href)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs text-white/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.12] border border-white/10 transition-colors"
                >
                  {item.label}
                  <ArrowUpRight size={11} className="text-white/45" />
                </button>
              ))}
              <button
                type="button"
                onClick={copyEmail}
                className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-white/75 hover:text-white bg-white/[0.04] hover:bg-white/[0.12] border border-white/10 transition-colors"
              >
                <Copy size={11} /> Copy Email
              </button>
            </div>

            {/* Terminal Output */}
            <div
              ref={outputRef}
              className="px-5 py-4 max-h-60 overflow-y-auto font-mono text-[12.5px] leading-relaxed space-y-2 bg-[#050505]"
            >
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === 'command'
                      ? 'text-white font-medium'
                      : line.type === 'hint'
                      ? 'text-white/45'
                      : 'text-[#c9c9c9] pl-2 border-l border-white/15'
                  }
                >
                  {line.content}
                </div>
              ))}
            </div>

            {/* Command Chips */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#0a0a0a] flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2.5 py-1 rounded font-mono text-[11px] text-white/70 hover:text-white bg-white/[0.04] hover:bg-white/[0.12] border border-white/10 transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-4 py-3 border-t border-white/10 bg-black"
            >
              <span className="font-mono text-xs text-white/45 shrink-0">~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g. whoami, skills, projects)..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none font-mono"
                aria-label="Shell command input"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="p-1.5 rounded bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-colors"
              >
                <CornerDownLeft size={13} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
