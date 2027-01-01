import React from 'react';
import { Scale, AlertTriangle } from 'lucide-react';

import Seo from '@/components/shared/Seo';
import LegalLayout, { LegalSection } from '@/components/shared/LegalLayout';
import { siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const DESCRIPTION =
  'Terms of use and financial disclaimers for HELIOS AI Labs, including acceptable use, intellectual property and limitation of liability.';

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({
    path: '/terms',
    title: 'Terms of Use',
    description: DESCRIPTION,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/terms' },
  ])
);

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description={DESCRIPTION}
        path="/terms"
        type="article"
        jsonLd={jsonLd}
      />

      <LegalLayout
        eyebrow="Legal Agreement"
        icon={<Scale className="h-4 w-4" />}
        title="Terms of Use"
        effectiveDate="1 January 2027"
        effectiveDateISO="2027-01-01"
      >
        <LegalSection
          title="Financial disclaimer"
          icon={<AlertTriangle className="h-5 w-5 text-warning-500" />}
          className="rounded-lg border border-warning-500/20 bg-warning-500/10 p-6"
        >
          <p className="text-[14px] text-primary-800">
            HELIOS is a portfolio analysis and education tool. It has read-only
            access to the accounts you connect and cannot place, change or cancel
            orders.{' '}
            <strong>We are not a SEBI-registered financial advisor.</strong> All
            figures, explanations, projections and paper-trading results are for
            information and education only, and can be wrong. Nothing in HELIOS is
            a recommendation to buy or sell. You are responsible for your
            investment decisions.
          </p>
        </LegalSection>

        <LegalSection title="1. Agreement and platform access">
          <p>
            By accessing HELIOS, you agree to be bound by
            these Terms. HELIOS is operated by {siteConfig.legalName},
            registered in {siteConfig.address.locality},{' '}
            {siteConfig.address.region}. You agree to use HELIOS only for
            tracking and learning about your own portfolio.
          </p>
        </LegalSection>

        <LegalSection title="2. Acceptable use and system integrity">
          <p className="mb-4">You are strictly prohibited from:</p>
          <ul className="list-disc space-y-2 pl-5 text-[14px]">
            <li>
              Reverse-engineering HELIOS software or models.
            </li>
            <li>
              Testing or attacking the security of HELIOS systems without our
              written permission.
            </li>
            <li>
              Trying to manipulate the AI assistant or to reach another
              user&rsquo;s data.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="3. Intellectual property">
          <p>
            The HELIOS software, designs and models are the intellectual property
            of{' '}
            {siteConfig.legalName}. You are granted a limited, non-exclusive
            licence to use HELIOS for your personal portfolio.
          </p>
        </LegalSection>

        <LegalSection title="4. Limitation of liability">
          <p>
            {siteConfig.legalName} shall not be liable for any direct, indirect,
            incidental, or consequential damages resulting from market
            movements, downtime, or errors in data or AI-generated explanations.
            Investments in securities are subject to market risks.
          </p>
        </LegalSection>

        <LegalSection
          title="5. Questions about these terms"
          className="border-t border-border-subtle pt-8"
        >
          <p>
            Write to us at{' '}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-link-600 hover:underline"
            >
              {siteConfig.email}
            </a>{' '}
            and we will reply by email.
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
