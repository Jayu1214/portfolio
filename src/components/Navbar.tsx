'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import {
  Home,
  User,
  FolderOpen,
  GraduationCap,
  Briefcase,
  Mail,
  Sun,
  Moon,
  Zap,
  Terminal,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/#about', label: 'About', icon: User },
  { href: '/experience', label: 'Experience', icon: Briefcase },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/education', label: 'Education', icon: GraduationCap },
  { href: '/contact', label: 'Contact', icon: Mail },
];

const NavLink = ({
  href,
  icon: Icon,
  children,
  onNavigate,
}: {
  href: string;
  icon: React.ElementType;
  children: React.ReactNode;
  onNavigate?: () => void;
}) => {
  const pathname = usePathname();
  const isActive = href === '/' ? pathname === '/' : pathname === href;

  const handleClick = (e: React.MouseEvent) => {
    if (href.startsWith('/#') && pathname === '/') {
      e.preventDefault();
      const targetId = href.replace('/', '');
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (onNavigate) onNavigate();
  };

  return (
    <Link href={href} onClick={handleClick}>
      <motion.div
        className={`nav-link flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive ? 'text-primary bg-primary/10' : 'text-foreground/80 hover:text-primary'
        }`}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <Icon size={17} />
        <span>{children}</span>
      </motion.div>
    </Link>
  );
};

const ThemeToggle = () => {
  const { theme, cyberMode, toggleTheme, toggleCyberMode, isTransitioning } = useTheme();

  return (
    <div className="flex items-center space-x-2">
      {!cyberMode && (
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-md transition-all text-foreground hover:text-primary hover:bg-accent"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle light/dark theme"
          title="Toggle Light / Dark Mode"
        >
          <AnimatePresence mode="wait">
            {theme === 'light' ? (
              <motion.div
                key="moon"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <Moon size={19} />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.2 }}
              >
                <Sun size={19} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      )}

      <motion.button
        onClick={toggleCyberMode}
        className={`p-2 rounded-md transition-all relative ${
          cyberMode
            ? 'text-cyber-accent hover:text-cyber-secondary shadow-cyber-glow'
            : 'text-foreground hover:text-primary hover:bg-accent'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        disabled={isTransitioning}
        aria-label="Toggle cyber mode"
        title="Toggle Cyber Mode"
      >
        <motion.div
          animate={cyberMode ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 0.5 }}
        >
          {cyberMode ? <Terminal size={19} /> : <Zap size={19} />}
        </motion.div>

        {cyberMode && (
          <motion.div
            className="absolute inset-0 rounded-md border border-cyber-primary"
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </motion.button>
    </div>
  );
};

export const Navbar = () => {
  const { cyberMode, isTransitioning } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  const navVariants = {
    professional: {
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(12px)',
      borderColor: 'rgba(255, 255, 255, 0.12)',
    },
    cyber: {
      backgroundColor: 'rgba(0, 255, 65, 0.05)',
      backdropFilter: 'blur(12px)',
      borderColor: 'rgba(0, 255, 65, 0.22)',
      boxShadow: '0 4px 20px rgba(0, 255, 65, 0.2)',
    },
  };

  return (
    <motion.nav
      initial="professional"
      animate={cyberMode ? 'cyber' : 'professional'}
      variants={navVariants}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 glass border-b ${
        cyberMode ? 'nav-cyber' : 'nav-professional'
      }`}
    >
      <motion.div className="h-[2.5px] bg-gradient-to-r from-primary via-sky-400 to-primary origin-left" style={{ scaleX: scrollYProgress }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div className="flex items-center" whileHover={{ scale: 1.04 }}>
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <span
                className={`text-xl font-bold tracking-tight ${
                  cyberMode ? 'text-cyber-primary font-cyber glitch' : 'text-foreground'
                }`}
                data-text="JAY.TRIVEDI"
              >
                {cyberMode ? 'JAY.TRIVEDI' : 'Jay Trivedi'}
              </span>
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.href} href={item.href} icon={item.icon}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <div className="md:hidden">
              <motion.button
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`p-2 rounded-md ${
                  cyberMode
                    ? 'text-cyber-primary hover:text-cyber-accent'
                    : 'text-foreground hover:text-primary'
                }`}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg px-4 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                icon={item.icon}
                onNavigate={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen flicker effect during mode transition */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, times: [0, 0.2, 0.4, 0.8, 1] }}
            className="fixed inset-0 bg-white dark:bg-black pointer-events-none z-[60]"
          />
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
