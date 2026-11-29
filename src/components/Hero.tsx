'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useTheme } from '@/context/ThemeContext';
import { profile, experiences, projects, skillGroups, certifications } from '@/data/portfolio';
import {
  Download,
  Github,
  Linkedin,
  Mail,
  Code,
  Zap,
  Play,
  Cpu,
  Database,
  Globe,
  Briefcase,
  Copy,
} from 'lucide-react';

const TypewriterText = ({
  texts,
  speed = 80,
  deleteSpeed = 42,
  delayBetween = 1900,
}: {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  delayBetween?: number;
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[currentIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), delayBetween);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
          }
        }
      },
      isDeleting ? deleteSpeed : speed
    );

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, texts, speed, deleteSpeed, delayBetween]);

  return (
    <span className="inline-block">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block w-1 h-7 bg-current ml-1 align-middle"
      />
    </span>
  );
};

interface TermLine {
  type: 'command' | 'output' | 'hint';
  content: string;
}

const INITIAL_LINES: TermLine[] = [
  { type: 'command', content: '$ whoami' },
  { type: 'output', content: 'jay-trivedi@ukg:~$ Solution Consultant | Workforce Management (SaaS)' },
  { type: 'command', content: '$ ls -la expertise/' },
  { type: 'output', content: 'WFM_Consulting  SaaS  Python  ML  LLM_Safety  Cybersecurity' },
  { type: 'hint', content: "Interactive shell ready — click a quick command below or type 'help'." },
];

const QUICK_CMDS = ['whoami', 'experience', 'skills', 'projects', 'contact', 'clear'] as const;

const InteractiveTerminal = () => {
  const [lines, setLines] = useState<TermLine[]>([]);
  const [introIndex, setIntroIndex] = useState(0);
  const [input, setInput] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (introIndex < INITIAL_LINES.length) {
      const timer = setTimeout(() => {
        setLines((prev) => [...prev, INITIAL_LINES[introIndex]]);
        setIntroIndex((prev) => prev + 1);
      }, 650);
      return () => clearTimeout(timer);
    }
  }, [introIndex]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([{ type: 'hint', content: "Cleared. Type 'help' or click any command chip." }]);
      return;
    }

    const next: TermLine[] = [{ type: 'command', content: `$ ${rawCmd.trim()}` }];

    if (cmd === 'help') {
      next.push({
        type: 'output',
        content: 'Available: whoami | experience | skills | projects | certs | contact | clear',
      });
    } else if (cmd === 'whoami') {
      next.push({ type: 'output', content: `${profile.name} — ${profile.role}` });
      next.push({ type: 'output', content: `Location: ${profile.location} | B.Tech CS (SIT Pune)` });
    } else if (cmd === 'experience') {
      experiences.forEach((ex) =>
        next.push({ type: 'output', content: `• ${ex.company} — ${ex.position} (${ex.period})` })
      );
    } else if (cmd === 'skills') {
      skillGroups.forEach((g) =>
        next.push({ type: 'output', content: `[${g.title}] ${g.items.join(', ')}` })
      );
    } else if (cmd === 'projects') {
      projects.forEach((p) =>
        next.push({ type: 'output', content: `• ${p.title} (${p.period}) — ${p.technologies.join(', ')}` })
      );
    } else if (cmd === 'certs') {
      certifications.forEach((c) =>
        next.push({ type: 'output', content: `• ${c.name} — ${c.issuer}` })
      );
    } else if (cmd === 'contact') {
      next.push({ type: 'output', content: `Email: ${profile.email} | Phone: ${profile.phone}` });
      next.push({ type: 'output', content: `LinkedIn: ${profile.linkedin}` });
    } else {
      next.push({ type: 'hint', content: `Command not found: '${rawCmd}'. Try 'help'.` });
    }

    setLines((prev) => [...prev, ...next]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const replayIntro = () => {
    setLines([]);
    setIntroIndex(0);
  };

  return (
    <motion.div
      className="terminal glass text-left"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
    >
      <div className="terminal-header">
        <div className="terminal-dot red" />
        <div className="terminal-dot yellow" />
        <div className="terminal-dot green" />
        <span className="text-xs sm:text-sm font-mono text-gray-400 ml-3">
          jay-trivedi@ukg-wfm: ~
        </span>
        <motion.button
          onClick={replayIntro}
          className="ml-auto p-1 rounded text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Replay terminal intro"
          title="Replay intro"
        >
          <Play size={14} />
        </motion.button>
      </div>

      <div ref={outputRef} className="terminal-content">
        {lines.map((line, index) => (
          <motion.div
            key={index}
            className="terminal-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <span
              className={
                line.type === 'command'
                  ? 'terminal-prompt'
                  : line.type === 'hint'
                  ? 'text-gray-400'
                  : 'text-emerald-400'
              }
            >
              {line.content}
            </span>
          </motion.div>
        ))}
        {introIndex < INITIAL_LINES.length && <span className="terminal-cursor" />}
      </div>

      {/* Quick Command Chips */}
      <div className="px-4 py-2 bg-[#111620] border-t border-white/10 flex flex-wrap gap-1.5">
        {QUICK_CMDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2.5 py-1 rounded text-[11px] font-mono bg-white/5 hover:bg-primary/25 text-gray-300 hover:text-white border border-white/10 transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Live Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#0a0e14] border-t border-white/10 font-mono text-xs sm:text-sm"
      >
        <span className="text-emerald-400 shrink-0">jay@wfm:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. help, skills, projects)..."
          className="w-full bg-transparent text-gray-100 placeholder:text-gray-500 focus:outline-none"
          aria-label="Interactive terminal command input"
        />
      </form>
    </motion.div>
  );
};

const FloatingElements = () => {
  const elements = [
    { icon: Code, delay: 0, position: { top: '12%', left: '8%' } },
    { icon: Database, delay: 0.5, position: { top: '20%', right: '12%' } },
    { icon: Cpu, delay: 1, position: { bottom: '28%', left: '12%' } },
    { icon: Globe, delay: 1.5, position: { bottom: '18%', right: '10%' } },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block">
      {elements.map((el, idx) => {
        const Icon = el.icon;
        return (
          <motion.div
            key={idx}
            style={el.position}
            className="absolute text-primary/20"
            animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0] }}
            transition={{ duration: 6, delay: el.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon size={38} />
          </motion.div>
        );
      })}
    </div>
  );
};

const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { cyberMode } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    for (let i = 0; i < 42; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = cyberMode ? '0, 255, 65' : '139, 92, 246';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${color}, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [cyberMode]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60" />;
};

export const Hero = () => {
  const { cyberMode } = useTheme();

  const professionalRoles = [
    'Solution Consultant @ UKG',
    'Workforce Management & SaaS',
    'AI Safety & Machine Learning',
    'Cybersecurity & Systems Builder',
  ];

  const cyberRoles = [
    'SOLUTION_ARCHITECT.wfm',
    'LLM_SAFETY_SHIELD.py',
    'ENTERPRISE_SAAS.exe',
    'NETSEC_ANALYST.sh',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(profile.email)
      .then(() => toast.success('Email copied to clipboard!'))
      .catch(() => toast.error('Could not copy email'));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <ParticleField />
      <FloatingElements />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-primary/10 text-primary border border-primary/25">
              <Briefcase size={15} />
              <span>Solution Consultant · Workforce Management at UKG</span>
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className={`text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 ${
              cyberMode ? 'font-cyber text-cyber-primary glitch' : 'text-gradient'
            }`}
            data-text={profile.name}
          >
            {profile.name}
          </motion.h1>

          {/* Typewriter Role */}
          <motion.div
            variants={itemVariants}
            className={`text-xl sm:text-2xl md:text-3xl font-semibold mb-6 min-h-[2.5rem] ${
              cyberMode ? 'font-mono text-cyber-accent' : 'text-foreground'
            }`}
          >
            <TypewriterText texts={cyberMode ? cyberRoles : professionalRoles} />
          </motion.div>

          {/* Summary */}
          <motion.p
            variants={itemVariants}
            className={`max-w-3xl mx-auto text-base sm:text-lg mb-9 leading-relaxed ${
              cyberMode ? 'text-muted-foreground font-mono' : 'text-muted-foreground'
            }`}
          >
            {cyberMode
              ? '>>> Bridging enterprise Workforce Management (SaaS) with AI safety, machine learning, and security engineering <<<'
              : profile.summary}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 justify-center items-center mb-9"
          >
            <Link href="/projects">
              <motion.span
                className="btn-primary animate-pulse-glow inline-flex items-center gap-2"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Zap size={18} />
                {cyberMode ? 'EXECUTE_PROJECTS' : 'Explore Projects'}
              </motion.span>
            </Link>

            <motion.a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Jay_Trivedi_Solution_Consultant_Resume.pdf"
              className="btn-secondary inline-flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Download size={18} />
              {cyberMode ? 'DOWNLOAD_CV.pdf' : 'Download Resume'}
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary inline-flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Copy size={17} />
              <span>Copy Email</span>
            </motion.button>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div variants={itemVariants} className="flex justify-center items-center gap-4 mb-10">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-full bg-card/80 border border-border hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-full bg-card/80 border border-border hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
            >
              <Github size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Jay Trivedi"
              className="p-3 rounded-full bg-card/80 border border-border hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
            >
              <Mail size={20} />
            </a>
          </motion.div>

          {/* Genuinely Interactive Terminal */}
          <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
            <InteractiveTerminal />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
