import React from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileText,
  Layers,
  LineChart,
  MessageSquareText,
  Calculator,
} from 'lucide-react';

import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import { HeroSection } from '@/components/ui/HeroSection';
import { ButtonLink } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import ClosingCta from '@/components/shared/ClosingCta';
import { FeatureGrid, FeatureItem } from '@/components/ui/FeatureGrid';
import { RevealText } from '@/components/ui/Reveal';
import { siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  softwareApplicationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const TITLE = 'HELIOS portfolio app: features and security';
const DESCRIPTION =
  'Connect Zerodha, Upstox, Angel One, Fyers, ICICI Direct or Groww read-only, or upload a CAS statement. HELIOS shows and explains your portfolio.';

// Only capabilities that are live in the app.
const features = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: 'All accounts together',
    description:
      'Zerodha Kite, Upstox, Angel One, Fyers, ICICI Direct and Groww in one portfolio.',
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: 'CAS statement upload',
    description:
      'Add mutual funds and demat holdings from your Consolidated Account Statement.',
  },
  {
    icon: <MessageSquareText className="h-5 w-5" />,
    title: 'Ask CIO',
    description:
      'An AI assistant that explains your own figures in plain language. It does not tell you what to buy or sell.',
  },
  {
    icon: <LineChart className="h-5 w-5" />,
    title: 'What-if and paper trading',
    description: 'Try an idea with simulated money before you act on it.',
  },
  {
    icon: <Bell className="h-5 w-5" />,
    title: 'Alerts',
    description:
      'Get told when something in your portfolio crosses a level you set.',
  },
  {
    icon: <Calculator className="h-5 w-5" />,
    title: 'Free calculators and guides',
    description:
      'Brokerage, tax and savings calculators, with short guides for Indian investors.',
  },
];

const steps = [
  ['Request access', 'HELIOS is invite-only for now. Send your name and email in the app.'],
  ['Connect an account', 'Link a broker with read-only access, or upload a CAS statement.'],
  ['Read and ask', 'See what changed and why, and ask about any figure.'],
];

const security = [
  'Read-only access: HELIOS cannot place, change or cancel an order.',
  'Broker tokens are encrypted on our servers and are never sent to your browser.',
  'Every request is checked, so each person sees only their own accounts.',
  'You can download your data or close your account at any time.',
];

const jsonLd = buildJsonLd(
  organizationSchema(),
  softwareApplicationSchema(),
  webPageSchema({ path: '/product', title: TITLE, description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Product', path: '/product' },
  ])
);

export default function ProductPage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/product" jsonLd={jsonLd} />

      <HeroSection
        theme="light"
        alignment="center"
        badge="HELIOS"
        title={
          <>
            <RevealText text="Every account." />
            <br />
            <RevealText text="One clear view." className="text-accent-700" />
          </>
        }
        subtitle="HELIOS is a web app that reads your broker accounts and statements, shows them as one portfolio, and explains what moved and why."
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
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Ask a question
          </ButtonLink>
        }
      />

      <section
        id="features"
        className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <SectionHeading
          eyebrow="Features"
          title="What you can do with HELIOS"
          align="center"
          className="mb-10 sm:mb-12 lg:mb-16"
        />
        <FeatureGrid columns={3}>
          {features.map((feature) => (
            <FeatureItem key={feature.title} {...feature} />
          ))}
        </FeatureGrid>
      </section>

      <section className="border-y border-border-subtle bg-surface-sunken py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From sign-up to your first answer"
            className="mb-10"
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li
                key={title}
                className="rounded-xl border border-border-default bg-surface-card p-6"
              >
                <span className="text-[13px] font-bold text-accent-700">
                  Step {i + 1}
                </span>
                <h3 className="mb-2 mt-1 text-[18px] font-bold">{title}</h3>
                <p className="text-[14px] leading-relaxed text-text-secondary">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="security" className="bg-primary-700 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <SectionHeading
            eyebrow="Security"
            title="HELIOS can read. It can never trade."
            description="There is no code in HELIOS that places an order, and an automated test stops the build if any appears."
            inverse
          />
          <ul className="space-y-4">
            {security.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[15px] leading-relaxed text-white/80"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-500"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
