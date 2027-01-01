'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Copy, Check, ArrowDown, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { profile } from '@/data/portfolio';
import { Magnetic } from './Magnetic';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_135039_b04d00db-6ee2-4e2a-a7f5-b2dfd3d24fd2.mp4';

const ROLES = [
  'WFM Solution Consultant @ UKG',
  'Enterprise SaaS Architect',
  'AI Safety & LLM Engineer',
  'Cybersecurity & Systems Builder',
];

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';

function ScrambleRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [display, setDisplay] = useState(ROLES[0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(ROLES[roleIndex]);
      return;
    }

    const target = ROLES[roleIndex];
    let frame = 0;
    const totalFrames = 22;
    let raf = 0;

    const scramble = () => {
      frame += 1;
      const resolved = Math.floor((frame / totalFrames) * target.length);
      let next = '';
      for (let i = 0; i < target.length; i++) {
        if (target[i] === ' ' || target[i] === '·' || target[i] === '&' || target[i] === '@') {
          next += target[i];
        } else if (i < resolved) {
          next += target[i];
        } else {
          next += CHARS[(frame * 3 + i * 7) % CHARS.length];
        }
      }
      setDisplay(next);
      if (frame < totalFrames) {
        raf = requestAnimationFrame(scramble);
      } else {
        setDisplay(target);
      }
    };

    raf = requestAnimationFrame(scramble);
    const interval = setTimeout(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3400);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(interval);
    };
  }, [roleIndex]);

  return (
    <span className="font-mono text-[11.5px] sm:text-xs uppercase tracking-[0.16em] text-emerald-100 tabular-nums">
      {display}
    </span>
  );
}

function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTime(`${ist} IST`);
      } catch {
        setTime('PUNE, IN');
      }
    };
    fmt();
    const id = setInterval(fmt, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-200/75 tabular-nums">
      {time ? `${time} · Pune, IN` : 'Pune, India'}
    </span>
  );
}

export function HeroSection() {
  const [videoReady, setVideoReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const loop = () => {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      if (mediaWrapRef.current) {
        mediaWrapRef.current.style.transform = `translate3d(${(cx * 14).toFixed(1)}px, ${(cy * 8).toFixed(1)}px, 0)`;
      }
      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate3d(${(cx * -24).toFixed(1)}px, ${(cy * -10).toFixed(1)}px, 0)`;
      }
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        setCopied(true);
        toast.success('Email copied to clipboard');
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => toast.error('Could not copy email'));
  };

  return (
    <section
      id="top"
      className="relative min-h-[100vh] min-h-[100dvh] bg-[#060711] pt-24 sm:pt-28 pb-10 px-5 sm:px-8 lg:px-12 flex flex-col justify-between overflow-x-clip"
    >
      {/* Chromatic Aurora Background Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="animate-aurora absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-indigo-600/25 blur-[130px]" />
        <div
          className="animate-aurora absolute top-[18%] right-[-80px] w-[420px] h-[420px] rounded-full bg-cyan-500/22 blur-[120px]"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="animate-aurora absolute bottom-[-60px] left-[28%] w-[380px] h-[380px] rounded-full bg-emerald-500/18 blur-[120px]"
          style={{ animationDelay: '-8s' }}
        />
      </div>

      {/* Subtle Giant Ghost Wordmark Behind Everything */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[18%] sm:top-[14%] flex justify-center overflow-hidden will-change-transform z-0"
      >
        <span className="text-[clamp(6rem,23vw,22rem)] font-semibold tracking-[-0.07em] leading-[0.82] bg-gradient-to-b from-indigo-400/[0.11] via-cyan-400/[0.06] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          TRIVEDI
        </span>
      </div>

      {/* Main Asymmetric Split Grid */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto">
        {/* Left Column: Editorial Display Copy */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="status-badge animate-soft-rise mb-6" style={{ animationDelay: '0.1s' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.95)] animate-pulse" />
            <ScrambleRole />
          </div>

          <h1 className="text-[clamp(2.85rem,7.2vw,6.4rem)] font-medium tracking-[-0.048em] leading-[0.95] text-white">
            <span className="block overflow-hidden pb-1">
              <span className="block animate-mask-rise" style={{ animationDelay: '0.22s' }}>
                Workforce
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="block animate-mask-rise" style={{ animationDelay: '0.34s' }}>
                <em className="serif-accent">Strategy</em> meets
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="block animate-mask-rise" style={{ animationDelay: '0.46s' }}>
                Engineering<span className="gradient-text">.</span>
              </span>
            </span>
          </h1>

          <p
            className="animate-soft-rise text-[15.5px] sm:text-[17.5px] text-slate-300/90 max-w-[540px] leading-[1.6] mt-7"
            style={{ animationDelay: '0.62s' }}
          >
            Jay Trivedi — Solution Consultant at UKG translating complex enterprise
            workforce requirements into scalable SaaS systems, with hands-on roots in{' '}
            <span className="text-emerald-300 font-medium">AI safety</span>,{' '}
            <span className="text-cyan-300 font-medium">machine learning</span>, and{' '}
            <span className="text-indigo-300 font-medium">cybersecurity</span>.
          </p>

          <div
            className="animate-soft-rise flex flex-wrap items-center gap-3 mt-9"
            style={{ animationDelay: '0.76s' }}
          >
            <Magnetic>
              <a href="#work" className="btn-solid !h-[48px] !px-7">
                <span>View Selected Work</span>
                <ArrowDown size={15} />
              </a>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-ghost !h-[48px] !px-6"
              >
                {copied ? <Check size={15} className="text-emerald-300" /> : <Copy size={14} />}
                <span>{copied ? 'Email Copied' : profile.email}</span>
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Right Column: Inset Sculptural Media Frame with Chromatic Tint & Pointer Parallax */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={mediaWrapRef}
            className="relative w-full max-w-[490px] aspect-[4/5] sm:aspect-[5/6] rounded-[32px] border border-indigo-400/30 bg-[#080a18] overflow-hidden will-change-transform shadow-[0_30px_90px_-20px_rgba(99,102,241,0.38)] animate-soft-rise"
            style={{ animationDelay: '0.4s' }}
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              className={`w-full h-full object-cover object-center opacity-0 ${
                videoReady ? 'hero-video-ready' : ''
              }`}
              style={{ filter: 'contrast(1.12) brightness(0.95) saturate(1.25)' }}
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>

            {/* Chromatic duotone wash over particle wave video */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-color"
              style={{
                background:
                  'linear-gradient(135deg, rgba(99,102,241,0.7) 0%, rgba(6,182,212,0.55) 55%, rgba(16,185,129,0.55) 100%)',
              }}
            />

            {/* Subtle inner vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(6,7,17,0.5) 0%, transparent 28%, transparent 56%, rgba(6,7,17,0.92) 100%)',
              }}
            />

            {/* Top corner metadata */}
            <div className="absolute top-5 inset-x-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/90">
                <Sparkles size={11} className="text-cyan-300" />
                00 / Index
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-950/70 backdrop-blur-md border border-indigo-400/35 font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-100">
                UKG · 2026
              </span>
            </div>

            {/* Bottom overlay card inside media plate */}
            <div className="absolute bottom-5 inset-x-5 rounded-2xl bg-[#090c1d]/75 backdrop-blur-xl border border-cyan-400/25 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                  Latest Focus
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  The Shield — LLM Safety Layer
                </p>
              </div>
              <Link
                href="/projects"
                aria-label="Inspect projects"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-white flex items-center justify-center shrink-0 hover:scale-105 transition-transform shadow-[0_0_18px_rgba(56,189,248,0.45)]"
              >
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Corner Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-8 mt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <LiveClock />
        <div className="flex items-center gap-6 text-xs font-mono text-slate-300/70 uppercase tracking-[0.14em]">
          <span className="text-emerald-300/90">Intern → Full-Time @ UKG</span>
          <span className="hidden sm:inline text-white/25">/</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
