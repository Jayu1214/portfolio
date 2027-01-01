'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Command } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { CommandPalette } from './CommandPalette';

const NAV_LINKS = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/education', label: 'Education' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060711]/90 backdrop-blur-2xl border-b border-indigo-400/20 shadow-[0_8px_30px_rgba(6,7,17,0.75)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left: Gradient Mark + Wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2.5 justify-self-start group"
            aria-label="Jay Trivedi — Home"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="jt-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1" />
                  <stop offset="0.55" stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#10b981" />
                </linearGradient>
              </defs>
              <rect
                x="1.5"
                y="1.5"
                width="21"
                height="21"
                rx="6"
                stroke="url(#jt-grad)"
                strokeWidth="1.5"
                fill="rgba(99,102,241,0.12)"
              />
              <path
                d="M13.5 6v8.2a3.3 3.3 0 0 1-3.3 3.3H8.5"
                stroke="#f8fafc"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <circle cx="16.2" cy="7.2" r="1.6" fill="#34d399" />
            </svg>
            <span className="text-[15.5px] font-semibold tracking-[-0.03em] text-white">
              Jay Trivedi
              <span className="gradient-text font-bold">.</span>
            </span>
          </Link>

          {/* Center: Chromatic Glass Pills (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-2 justify-self-center"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname === `${link.href}/`;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-pill"
                  data-active={isActive ? 'true' : 'false'}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Command Palette + Primary Resume Pill + Mobile Burger */}
          <div className="flex items-center gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 h-[38px] px-3 rounded-full border border-indigo-400/25 bg-[#0d1020]/85 backdrop-blur-md text-xs font-mono text-sky-200 hover:text-white hover:border-cyan-400/60 transition-colors"
              aria-label="Open command shell"
              title="Open interactive shell (⌘K)"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Jay_Trivedi_Solution_Consultant_Resume.pdf"
              className="btn-solid !h-[38px] !px-4 !text-[13px]"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-[38px] h-[38px] rounded-full border border-indigo-400/30 bg-[#0d1020]/85 backdrop-blur-md flex flex-col items-center justify-center gap-[5px] relative z-[60]"
            >
              <span
                className={`block w-4 h-[1.5px] bg-white transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-cyan-300 transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-white transition-transform duration-200 ${
                  menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Frosted Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-[#060711]/92 backdrop-blur-2xl flex flex-col justify-center px-6 gap-3"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="w-full h-14 rounded-xl border border-indigo-400/20 bg-indigo-500/10 flex items-center justify-between px-5 text-lg font-medium text-white"
            >
              <span>Home</span>
              <ArrowUpRight size={17} className="text-cyan-300" />
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="w-full h-14 rounded-xl border border-white/15 bg-white/[0.04] flex items-center justify-between px-5 text-lg font-medium text-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={17} className="text-cyan-300" />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCmdOpen(true);
              }}
              className="w-full h-14 rounded-xl border border-cyan-400/30 bg-cyan-500/10 flex items-center justify-between px-5 text-base font-mono text-cyan-100 mt-2"
            >
              <span className="inline-flex items-center gap-2">
                <Command size={16} /> Open Shell
              </span>
              <span className="text-xs text-cyan-300/80">⌘K</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
