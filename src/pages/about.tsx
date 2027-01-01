import React from 'react';
import { ArrowRight } from 'lucide-react';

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
  'HELIOS AI Labs Private Limited is the Indian product company behind HELIOS, a read-only portfolio app that explains your investments in plain language.';

const facts = [
  ['Company', siteConfig.legalName],
  ['Incorporated', '18 May 2026'],
  ['Recognition', 'Startup recognised by DPIIT, Government of India (DIPP302364)'],
  ['Product', 'HELIOS, a portfolio web app'],
  [
    'Registered address',
    `${siteConfig.address.locality}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, India`,
  ],
];

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({ path: '/about', title: 'About', description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ])
);

export default function AboutPage() {
  return (
    <Layout>
      <Seo title="About" description={DESCRIPTION} path="/about" jsonLd={jsonLd} />

      <HeroSection
        theme="light"
        alignment="left"
        badge="About us"
        title={<RevealText text="The company behind HELIOS" />}
        subtitle="We build one product: HELIOS, the app that shows Indian investors their whole portfolio and explains it in plain language."
      />

      <section className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <SectionHeading eyebrow="Why HELIOS" title="Investors deserve clear answers" className="mb-6" />
          <div className="space-y-4 text-[15px] leading-relaxed text-text-secondary">
            <p>
              Many people hold shares and funds in several places. Each account
              shows its own numbers, and none of them explains the full picture.
            </p>
            <p>
              HELIOS reads those accounts, puts them together and explains what
              changed. You decide, and you place your own trades with your
              broker.
            </p>
            <p>HELIOS is live and invite-only while we improve it with our first users.</p>
          </div>
        </div>
        <dl className="h-fit divide-y divide-border-subtle rounded-xl border border-border-default bg-surface-card px-6">
          {facts.map(([label, value]) => (
            <div key={label} className="py-4">
              <dt className="text-[12px] font-bold uppercase tracking-wider text-text-tertiary">
                {label}
              </dt>
              <dd className="mt-1 text-[15px] font-medium text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-4 pb-16 text-center sm:px-6 lg:pb-24">
        <ButtonLink
          href="/product"
          variant="primary"
          size="lg"
          trailingIcon={<ArrowRight className="h-4 w-4" />}
        >
          See the product
        </ButtonLink>
      </section>
    </Layout>
  );
}
