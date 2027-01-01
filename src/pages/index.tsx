import React from 'react';
import { ArrowRight, Layers, LineChart, MessageSquareText } from 'lucide-react';

import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import { HeroSection } from '@/components/ui/HeroSection';
import { ButtonLink } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import ClosingCta from '@/components/shared/ClosingCta';
import { FeatureGrid, FeatureItem } from '@/components/ui/FeatureGrid';
import { Reveal, RevealText } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/Card';
import Marquee from '@/components/visuals/Marquee';
import { riseIn } from '@/lib/motion';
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

const features = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: 'One portfolio view',
    description:
      'Connect your broker accounts or upload a CAS statement, and see all your holdings together.',
  },
  {
    icon: <MessageSquareText className="h-5 w-5" />,
    title: 'Plain answers',
    description:
      'Ask CIO, the HELIOS assistant, explains any figure in your portfolio in simple words.',
  },
  {
    icon: <LineChart className="h-5 w-5" />,
    title: 'Try it first',
    description:
      'Test what-if scenarios and practise with paper trading. No real money is used.',
  },
];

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

      <HeroSection
        theme="inverse"
        badge="Portfolio app for Indian investors"
        title={
          <>
            <RevealText text="Your whole portfolio," />
            <br />
            <RevealText text="explained" className="text-accent-500" />
          </>
        }
        subtitle="HELIOS brings your broker accounts and statements into one read-only view, and tells you in plain language what changed and why."
        primaryAction={
          <ButtonLink
            href={siteConfig.product.url}
            variant="primary"
            size="lg"
            trailingIcon={<ArrowRight className="h-4 w-4" />}
          >
            Open HELIOS
          </ButtonLink>
        }
        secondaryAction={
          <ButtonLink
            href="/product"
            variant="secondary"
            size="lg"
            className="border-white/20 bg-white/10 text-white hover:border-white/30 hover:bg-white/20"
          >
            See how it works
          </ButtonLink>
        }
        footer={
          <div className="mx-auto grid max-w-2xl grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { value: '6', label: 'Indian brokers supported' },
              { value: 'Read-only', label: 'Access to your accounts' },
              { value: '0', label: 'Orders HELIOS can place' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-4 text-center sm:py-5">
                <span className="block text-[24px] font-bold text-accent-500 sm:text-[26px]">
                  {stat.value}
                </span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        }
      />

      <section
        aria-label="Supported brokers"
        className="border-b border-border-subtle bg-neutral-50 py-6 sm:py-8"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-4 px-4 sm:gap-6 sm:px-6 md:flex-row md:gap-10 lg:px-8">
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary sm:text-[12px]">
            Connects with
          </span>
          <Marquee className="flex-1" duration={28}>
            {BROKERS.map((name) => (
              <span
                key={name}
                className="mx-5 text-base font-bold text-text-tertiary sm:mx-8 sm:text-lg"
              >
                {name}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="The product"
          title="What HELIOS does"
          description="Everything you own, in one place, in words you understand."
          action={
            <ButtonLink
              href="/product#features"
              variant="tertiary"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
            >
              All features
            </ButtonLink>
          }
          className="mb-10 sm:mb-12 lg:mb-16"
        />
        <FeatureGrid columns={3}>
          {features.map((feature, i) => (
            <FeatureItem key={feature.title} index={i + 1} {...feature} />
          ))}
        </FeatureGrid>
      </section>

      <section className="border-y border-border-subtle bg-surface-sunken py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <SectionHeading
            eyebrow="Ask CIO"
            title="Ask about any number in your portfolio"
            description="HELIOS explains; you decide. You place every trade yourself, with your own broker."
          />
          <Reveal variants={riseIn}>
            <SpotlightCard className="p-5 sm:p-6" tilt={2}>
              <p className="mb-4 inline-block rounded-full border border-border-default bg-surface-sunken px-2.5 py-1 text-[11px] font-semibold text-text-secondary">
                Example with sample data
              </p>
              <p className="mb-3 ml-auto w-fit max-w-[85%] rounded-lg bg-primary-700 px-4 py-3 text-[14px] text-white">
                Why did my portfolio fall today?
              </p>
              <p className="max-w-[92%] rounded-lg border border-border-default bg-white px-4 py-3 text-[14px] leading-relaxed text-text-primary">
                Your portfolio is down ₹1,200 today. Most of that, ₹900, comes
                from one bank share that fell 3%. Your mutual funds did not
                change, because today&rsquo;s NAV is not published yet.
              </p>
              <p className="mt-4 border-t border-border-subtle pt-4 text-[12px] leading-relaxed text-text-tertiary">
                For education only. Not investment advice.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
