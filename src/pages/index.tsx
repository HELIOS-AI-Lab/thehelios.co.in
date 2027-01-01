import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import AccessDiagram from '@/components/demos/AccessDiagram';
import AskDemo from '@/components/demos/AskDemo';
import MergeDemo from '@/components/demos/MergeDemo';
import ReportDemo from '@/components/demos/ReportDemo';
import WhatIfDemo from '@/components/demos/WhatIfDemo';
import { ButtonLink } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site';
import {
  buildJsonLd,
  organizationSchema,
  softwareApplicationSchema,
  webPageSchema,
  websiteSchema,
} from '@/lib/structured-data';

const TITLE = 'HELIOS | Portfolio app for Indian investors by HELIOS AI Labs';
const DESCRIPTION =
  'HELIOS brings your Indian broker accounts and CAS statements into one read-only view and explains in plain language what changed and why.';

// Same list as the live app.
const BROKERS = ['Zerodha Kite', 'Upstox', 'Angel One', 'Fyers', 'ICICI Direct', 'Groww'];

const jsonLd = buildJsonLd(
  organizationSchema(),
  websiteSchema(),
  softwareApplicationSchema(),
  webPageSchema({ path: '/', title: TITLE, description: DESCRIPTION })
);

export default function HomePage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/" jsonLd={jsonLd} />

      <section className="bg-primary-700 text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-8 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.75rem,1.4rem+5.4vw,5.5rem)] font-bold leading-[0.98]">
              Your whole portfolio, explained
            </h1>
            <p className="mt-7 max-w-[46ch] text-[18px] leading-relaxed text-white/80 sm:text-[20px]">
              HELIOS brings your Indian broker accounts and statements into one
              view, and tells you in plain language what changed and why.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={siteConfig.product.url} variant="primary" size="lg">
                Open HELIOS
              </ButtonLink>
              <ButtonLink
                href="/product"
                variant="secondary"
                size="lg"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                See what it does
              </ButtonLink>
            </div>
          </div>
          <MergeDemo />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="max-w-[32ch] font-display text-[clamp(1.5rem,1.1rem+1.7vw,2.4rem)] font-semibold leading-[1.2] tracking-tight">
          Works with {BROKERS.slice(0, -1).join(', ')} and {BROKERS.at(-1)}. Mutual
          funds come in from your CAS statement.
        </p>
      </section>

      <section className="bg-accent-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 max-w-[18ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05] lg:mb-14">
            Ask about any number you see
          </h2>
          <AskDemo />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <h2 className="mb-10 max-w-[18ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05] lg:mb-14">
          Try a change before you make it
        </h2>
        <WhatIfDemo />
      </section>

      <section className="overflow-hidden bg-accent-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 max-w-[18ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05] lg:mb-14">
            Statements and tax files, ready to download
          </h2>
          <ReportDemo />
        </div>
      </section>

      <section className="bg-primary-700 py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
          <h2 className="text-[clamp(2.25rem,1.3rem+3.6vw,4.25rem)] font-bold leading-[1]">
            HELIOS can read. It can never trade.
          </h2>
          <div className="max-w-[560px] text-[17px] leading-relaxed text-white/80">
            <AccessDiagram />
            <p className="mt-8">
              Access to your accounts is read-only. No code in HELIOS places,
              changes or cancels an order, and an automated test stops the build
              if any appears.
            </p>
            <p className="mt-5">
              <ButtonLink
                href="/product#security"
                variant="secondary"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                How we protect your data
              </ButtonLink>
            </p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
