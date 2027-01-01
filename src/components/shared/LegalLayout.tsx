import type { ReactNode } from 'react';
import Layout from '@/components/layout/Layout';
import { siteConfig } from '@/lib/site';

interface LegalLayoutProps {
  title: string;
  /** Human-readable date, e.g. "1 January 2027". */
  effectiveDate: string;
  /** Machine-readable ISO date for the <time> element. */
  effectiveDateISO: string;
  children: ReactNode;
}

/** Shared frame for /privacy, /terms and /cookies. */
export default function LegalLayout({
  title,
  effectiveDate,
  effectiveDateISO,
  children,
}: LegalLayoutProps) {
  return (
    <Layout>
      <article className="mx-auto w-full max-w-[760px] px-4 py-16 sm:px-6 lg:py-24">
        <h1 className="text-[clamp(2.25rem,1.2rem+4vw,4rem)] font-bold leading-[1.02]">{title}</h1>
        <p className="mt-5 text-[16px] text-text-secondary">
          {siteConfig.legalName}. In effect from{' '}
          <time dateTime={effectiveDateISO}>{effectiveDate}</time>.
        </p>
        <div className="mt-12 space-y-10 text-[16px] leading-relaxed text-text-secondary">
          {children}
        </div>
      </article>
    </Layout>
  );
}

interface LegalSectionProps {
  /** Omit for an untitled lead-in block. */
  title?: string;
  children: ReactNode;
  className?: string;
}

/** One clause. Always renders an h2 so the outline stays flat. */
export function LegalSection({ title, children, className }: LegalSectionProps) {
  return (
    <section className={className}>
      {title && <h2 className="mb-3 text-[22px] font-bold text-text-primary">{title}</h2>}
      {children}
    </section>
  );
}
