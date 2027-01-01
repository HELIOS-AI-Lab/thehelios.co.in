'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { EASE_SOFT } from '@/lib/motion';

const STORAGE_KEY = 'helios_cookie_consent';

/** Sentinel returned on the server, where localStorage does not exist. */
const UNKNOWN = 'unknown';

function subscribe(onStoreChange: () => void) {
  // Keeps the banner in sync if the choice is made in another tab
  window.addEventListener('storage', onStoreChange);
  return () => window.removeEventListener('storage', onStoreChange);
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). Treating it
    // as "already answered" is better than crashing the page over a banner.
    return UNKNOWN;
  }
}

function getServerSnapshot(): string {
  return UNKNOWN;
}

export default function CookieBanner() {
  /*
   * useSyncExternalStore is the sanctioned way to read a browser-only value
   * during render: hydration uses the server snapshot, so the first client
   * render matches the HTML exactly, and React re-reads the real value
   * immediately afterwards. Doing this with useEffect + setState would trigger
   * a cascading render.
   */
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);

  // Not over the first screen: it comes once the visitor has scrolled half a screen down
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => {
      if (window.scrollY > window.innerHeight / 2) setScrolled(true);
    };
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  const isVisible = stored === '' && scrolled && !dismissed;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'seen');
    } catch {
      /* see getSnapshot */
    }
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: EASE_SOFT }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border-default bg-white"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="text-[14px] text-text-secondary">
              This website stores only what it needs to work. Read our{' '}
              <Link href="/cookies" className="font-medium text-link-600 underline underline-offset-2">
                Cookie Policy
              </Link>
              .
            </p>
            <Button onClick={dismiss}>OK</Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
