'use client';

import { useState, type SVGProps } from 'react';
import Link from 'next/link';
import { Check, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Honeypot from '@/components/shared/Honeypot';
import { siteConfig } from '@/lib/site';
import Brand from './Brand';

// Native SVGs to replace the removed Lucide brand icons
const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const GitHubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const socialLinks = [
  { label: 'LinkedIn', href: siteConfig.socials.linkedin, Icon: LinkedInIcon },
  { label: 'X', href: siteConfig.socials.x, Icon: XIcon },
  { label: 'GitHub', href: siteConfig.socials.github, Icon: GitHubIcon },
];

const columns = [
  {
    title: 'Product',
    links: [
      ['HELIOS', '/product'],
      ['Features', '/features'],
      ['Reports', '/reports'],
      ['Security', '/security'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Careers', '/careers'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy Policy', '/privacy'],
      ['Terms of Use', '/terms'],
      ['Cookie Policy', '/cookies'],
    ],
  },
];

type SubscribeState = 'idle' | 'submitting' | 'done';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [subscribeState, setSubscribeState] = useState<SubscribeState>('idle');

  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubscribeState('submitting');
    setSubscribeError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'newsletter',
          email: form.email.value,
          website: form.website.value,
          elapsed: e.timeStamp, // ms since the page loaded
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Sending failed. Please try again.');
      setSubscribeState('done');
    } catch (err) {
      setSubscribeError(
        err instanceof TypeError
          ? 'Could not reach the server. Please try again.'
          : (err as Error).message
      );
      setSubscribeState('idle');
    }
  };

  return (
    <footer className="w-full bg-primary-800 text-[16px] text-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:pb-16">
          <div>
            <Brand />
            <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-white/75">
              Read-only portfolio tracking for Indian investors, with plain
              answers about your own holdings.
            </p>
          </div>

          <div>
            <h2 className="text-[22px] font-bold leading-tight">Get product news by email</h2>
            {subscribeState === 'done' ? (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-5 flex items-center gap-2 font-medium"
              >
                <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-accent-500" />
                You&rsquo;re on the list. We&rsquo;ll be in touch.
              </motion.p>
            ) : (
              <form className="mt-5 flex w-full gap-2" onSubmit={handleSubscribe}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="h-12 min-w-0 flex-1 rounded-lg border border-white/35 bg-transparent px-4 text-white transition-colors placeholder:text-white/65 hover:border-white/60 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                />
                <button
                  type="submit"
                  disabled={subscribeState === 'submitting'}
                  className="flex h-12 min-w-[112px] shrink-0 items-center justify-center rounded-lg bg-white px-5 font-semibold text-primary-700 transition-colors duration-200 hover:bg-accent-100 disabled:opacity-70"
                >
                  {subscribeState === 'submitting' ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                      <span className="sr-only">Sending</span>
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </button>
                <Honeypot />
              </form>
            )}
            {subscribeError && (
              <p role="alert" className="mt-3 text-[15px] font-medium text-[#FCA5A5]">
                {subscribeError}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t sm:grid-cols-3 border-white/15 py-12 lg:grid-cols-[1fr_1fr_1fr_1.4fr] lg:py-14">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 text-[17px] font-bold">{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <FooterLink href={href}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="max-lg:col-span-full">
            <h2 className="mb-3 text-[17px] font-bold">{siteConfig.legalName}</h2>
            <address className="not-italic leading-relaxed text-white/75">
              {siteConfig.address.locality}, {siteConfig.address.region}{' '}
              {siteConfig.address.postalCode}, India
              <br />
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-block py-1.5 text-accent-400 underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>
            </address>
            <div className="-ml-3 mt-2 flex">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center text-white/75 transition-colors hover:text-accent-400"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/15 pt-6 text-[14px] text-white/65 md:flex-row md:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.legalName}
          </p>
          <p>For education only, not investment advice.</p>
        </div>
      </div>
    </footer>
  );
}

/** Footer nav link. */
function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block py-1.5 text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
    >
      {children}
    </Link>
  );
}
