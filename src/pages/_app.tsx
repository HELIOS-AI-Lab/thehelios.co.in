import type { AppProps } from 'next/app';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { MotionConfig } from 'framer-motion';

import { siteConfig } from '@/lib/site';
import Navbar from '@/components/layout/Navbar';
import CookieBanner from '@/components/shared/CookieBanner';

// Import global CSS (ensure this file exists as shown in Step 4)
import '@/styles/globals.css';

// Same pair as the live app
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    /*
     * reducedMotion="user" makes every Framer Motion animation on the site
     * honour the OS setting: transforms and opacity are skipped to their final
     * value rather than tweened. It is the one switch that covers all of them.
     */
    <MotionConfig reducedMotion="user">
      <Head>
        {/* charSet is emitted by next/document automatically — don't duplicate it here */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0F2F31" />
        <meta name="format-detection" content="telephone=no" />

        {/* Icons — sized variants, so the tab no longer pulls the 907 KB master */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        <meta name="author" content={siteConfig.name} />
      </Head>

      {/* The font variables are injected into the main wrapper.
        The antialiased class ensures crisp rendering across browsers.
      */}
      <div
        className={`${body.variable} ${display.variable} font-sans antialiased text-text-primary bg-surface-page min-h-screen`}
      >
        {/* Keyboard users can jump the nav; hidden until focused */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-primary-700"
        >
          Skip to content
        </a>

        {/* Lives here, not in Layout, so it stays mounted between pages and its
            underline can slide from one link to the next. */}
        <Navbar />

        {/*
          Keying on the route remounts the subtree on navigation, which restarts
          the CSS entrance. Keep this a plain <div>: a <motion.div> around every
          page left the screen blank and broke the scroll-triggered animations.
        */}
        <div key={router.pathname} className="animate-page-enter">
          <Component {...pageProps} />
        </div>

        <CookieBanner />
      </div>
    </MotionConfig>
  );
}
