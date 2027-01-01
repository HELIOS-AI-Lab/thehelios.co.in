'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_STANDARD } from '@/lib/motion';
import { siteConfig } from '@/lib/site';

const navLinks = [
  { name: 'Product', href: '/product' },
  { name: 'Features', href: '/product#features' },
  { name: 'Reports', href: '/reports' },
  { name: 'Security', href: '/product#security' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const noSubscribe = () => () => {};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = router.pathname;

  // The #hash is unknown on the server, so use it only after hydration.
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const current =
    hydrated && navLinks.some((link) => link.href === router.asPath)
      ? router.asPath
      : pathname;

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
  }, [current]);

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
          ? 'h-14 bg-primary-700/85 backdrop-blur-xl border-white/10 shadow-8'
          : 'h-16 bg-primary-700 border-transparent'
      } text-white`}
    >
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">

        {/* Brand with Next.js Image */}
        <Link
          href="/"
          className="flex items-center gap-3 font-bold text-[17px] tracking-tight group"
        >
          <div className="h-8 w-8 overflow-hidden rounded">
            <Image
              src="/assets/helios-ai-logo-256.png"
              alt="HELIOS AI Labs"
              width={256}
              height={256}
              sizes="32px"
              className="object-contain h-full w-full"
              priority
            />
          </div>
          <span>
            HELIOS AI Labs
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
        >
          {navLinks.map((link) => {
            const isActive = current === link.href;
            return (
              <Link
                key={link.name}
                data-active={isActive || undefined}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={`text-[15px] font-medium px-3.5 py-1.5 rounded-md transition-colors duration-300 ease-standard relative ${
                  isActive
                    ? 'text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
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
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-px origin-left bg-accent-500 duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
          />
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={siteConfig.product.url}
            className="group relative inline-flex items-center justify-center gap-1.5 h-10 px-4 text-[15px] font-semibold bg-accent-500 text-primary-700 rounded transition-all duration-150 ease-standard overflow-hidden hover:bg-accent-400 hover:shadow-accent active:scale-[0.97]"
          >
            Open app
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden -mr-1 flex h-10 w-10 items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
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
            className="md:hidden absolute top-full left-0 w-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain bg-primary-800/95 backdrop-blur-xl border-b border-white/10 shadow-8"
          >
            <motion.nav
              aria-label="Mobile"
              className="flex flex-col p-4 gap-1"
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
                      className={`block text-[14px] font-medium px-4 py-3 rounded transition-colors ${
                        isActive
                          ? 'bg-white/10 text-white border-l-2 border-accent-500'
                          : 'text-white/80 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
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
                className="mt-4 pt-4 border-t border-white/10"
              >
                <Link
                  href={siteConfig.product.url}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 h-10 w-full text-[14px] font-semibold bg-accent-500 text-primary-700 rounded hover:bg-accent-400 active:bg-accent-300 transition-colors"
                >
                  Open app
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
