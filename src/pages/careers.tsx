import React from 'react';

import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import { HeroSection } from '@/components/ui/HeroSection';
import { ButtonLink } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealText } from '@/components/ui/Reveal';
import { siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const DESCRIPTION =
  'Work on HELIOS, the portfolio app for Indian investors. See what our small team values and how to write to us.';

const values = [
  ['Right before fast', 'People read their own money here. A wrong figure is the worst bug we can ship.'],
  ['Plain language', 'If an investor cannot understand a screen, the screen is not finished.'],
  ['Safe by design', 'Read-only access, encrypted tokens and tests that guard both.'],
];

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({ path: '/careers', title: 'Careers', description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
  ])
);

export default function CareersPage() {
  return (
    <Layout>
      <Seo title="Careers" description={DESCRIPTION} path="/careers" jsonLd={jsonLd} />

      <HeroSection
        theme="inverse"
        badge="Careers"
        title={<RevealText text="Build HELIOS with us" />}
        subtitle="We are a small team working on one product for Indian investors."
        primaryAction={
          <ButtonLink href={`mailto:${siteConfig.email}?subject=Careers`} variant="primary" size="lg">
            Write to us
          </ButtonLink>
        }
      />

      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="How we work"
          title="What we value"
          description="No open role is listed right now. If this fits you, send a short note and a link to your work."
          className="mb-10"
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map(([title, text]) => (
            <li
              key={title}
              className="rounded-xl border border-border-default bg-surface-card p-6"
            >
              <h3 className="mb-2 text-[18px] font-bold">{title}</h3>
              <p className="text-[14px] leading-relaxed text-text-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
