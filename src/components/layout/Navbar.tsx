'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_STANDARD } from '@/lib/motion';
import AppLink from './AppLink';
import Brand from './Brand';

const navLinks = [
  { name: 'Product', href: '/product' },
  { name: 'Features', href: '/features' },
  { name: 'Reports', href: '/reports' },
  { name: 'Security', href: '/security' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = router.pathname;

  // One underline for the whole menu: it slides to the active link, and fades
  // on pages that have none. The observer also covers font loading and resizing.
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    const bar = barRef.current;
    if (!nav || !bar) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>('[data-active]');
      if (!link) {
        bar.style.opacity = '0';
        return;
      }
      // Coming from hidden: appear in place instead of sliding in from elsewhere
      bar.style.transitionProperty = bar.style.opacity === '1' ? 'transform, opacity' : 'opacity';
      bar.style.transform = `translateX(${link.offsetLeft + 14}px) scaleX(${link.offsetWidth - 28})`;
      bar.style.opacity = '1';
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname]);

  // Detect scroll for dynamic header styling.
  // Reads are batched into a rAF and the listener is passive, so scrolling
  // never blocks the compositor and setState fires at most once per frame.
  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        frame = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // A route change can also come from the browser's back button, so close the
  // menu on navigation rather than only in the link's onClick.
  useEffect(() => {
    const close = () => setIsMobileMenuOpen(false);
    router.events.on('routeChangeComplete', close);
    return () => router.events.off('routeChangeComplete', close);
  }, [router.events]);

  // Stop the page behind the open mobile menu from scrolling
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMobileMenuOpen]);

  // Escape closes the menu
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-standard border-b ${
        scrolled
          ? 'h-16 bg-primary-700/95 backdrop-blur-md border-white/10'
          : 'h-[72px] bg-primary-700 border-transparent'
      } text-white`}
    >
      <div className="mx-auto grid h-full max-w-[1200px] grid-cols-[1fr_auto] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">

        <Brand priority />

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative flex items-center max-lg:hidden"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                data-active={isActive || undefined}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={`text-[15px] font-medium px-3.5 py-2.5 rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <span
            ref={barRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-1 left-0 h-[2px] w-px origin-left bg-accent-500 duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
          />
        </nav>

        <AppLink className="justify-self-end max-lg:hidden" />

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden -mr-2 flex h-11 w-11 items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav"
        >
          <motion.span
            key={isMobileMenuOpen ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.18, ease: EASE_STANDARD }}
            className="block"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </motion.span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown (Animated) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EASE_STANDARD }}
            className="lg:hidden absolute top-full left-0 h-[calc(100dvh-4rem)] w-full overflow-y-auto overscroll-contain bg-primary-700"
          >
            <motion.nav
              aria-label="Mobile"
              className="mx-auto flex max-w-[1200px] flex-col px-4 pb-10 pt-4 sm:px-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
              }}
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block border-b border-white/15 py-4 font-display text-[24px] font-bold leading-tight tracking-tight transition-colors ${
                        isActive
                          ? 'text-accent-400'
                          : 'text-white hover:text-accent-400'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-8"
              >
                <AppLink className="w-full" />
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
