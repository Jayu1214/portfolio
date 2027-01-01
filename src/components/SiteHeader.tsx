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
            ? 'bg-[#0C0C0C]/92 backdrop-blur-xl border-b border-[#D7E2EA]/15 shadow-[0_8px_28px_rgba(12,12,12,0.85)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between gap-6">
          {/* Left: Minimal wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-base md:text-lg font-semibold uppercase tracking-[0.08em] text-[#D7E2EA] hover:opacity-75 transition-opacity whitespace-nowrap"
            aria-label="Jay Trivedi — Home"
          >
            Jay<span className="jack-gradient-text">.</span>
          </Link>

          {/* Center: Evenly spaced uppercase links matching 3d-jack-portfolio-hero.md */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8 lg:gap-12">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname === `${link.href}/`;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm lg:text-[15px] font-medium uppercase tracking-[0.14em] transition-opacity duration-200 whitespace-nowrap ${
                    isActive
                      ? 'jack-gradient-text opacity-100'
                      : 'text-[#D7E2EA] hover:opacity-70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Shell + Resume + Mobile menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 h-[38px] px-3 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 text-xs font-mono text-[#D7E2EA] hover:border-[#B600A8] transition-colors"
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
              className="jack-contact-btn !h-[38px] !px-5 !text-[11px]"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-[38px] h-[38px] rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/85 flex flex-col items-center justify-center gap-[5px] relative z-[60]"
            >
              <span
                className={`block w-4 h-[1.5px] bg-[#D7E2EA] transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-[#B600A8] transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-[#D7E2EA] transition-transform duration-200 ${
                  menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-[#0C0C0C]/95 backdrop-blur-2xl flex flex-col justify-center px-6 gap-3"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="w-full h-14 rounded-full border border-[#D7E2EA]/20 flex items-center justify-between px-6 text-lg font-medium uppercase tracking-wider text-[#D7E2EA]"
            >
              <span>Home</span>
              <ArrowUpRight size={17} />
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="w-full h-14 rounded-full border border-[#D7E2EA]/20 flex items-center justify-between px-6 text-lg font-medium uppercase tracking-wider text-[#D7E2EA]"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCmdOpen(true);
              }}
              className="w-full h-14 jack-contact-btn mt-3 text-sm"
            >
              <Command size={15} />
              <span>Open Shell ⌘K</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
