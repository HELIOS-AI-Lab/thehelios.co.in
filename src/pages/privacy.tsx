import React from 'react';
import { ShieldCheck, Database, Lock } from 'lucide-react';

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
  'Privacy policy of HELIOS AI Labs: what HELIOS collects, where it is processed, and how to request deletion.';

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({
    path: '/privacy',
    title: 'Privacy Policy',
    description: DESCRIPTION,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ])
);

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description={DESCRIPTION}
        path="/privacy"
        type="article"
        jsonLd={jsonLd}
      />

      <LegalLayout
        eyebrow="Privacy"
        icon={<ShieldCheck className="h-4 w-4" />}
        title="Privacy Policy"
        effectiveDate="1 January 2027"
        effectiveDateISO="2027-01-01"
      >
        <LegalSection
          title="1. What we collect"
          icon={<Database className="h-5 w-5 text-accent-500" />}
        >
          <p className="mb-4">
            HELIOS collects the data it needs to show and explain your portfolio:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[14px]">
            <li>
              <strong className="text-text-primary">Identity and contact:</strong>{' '}
              name, email address and sign-in details.
            </li>
            <li>
              <strong className="text-text-primary">Portfolio data:</strong>{' '}
              holdings, positions, orders and funds from the broker accounts you
              connect, and the CAS statements you upload.
            </li>
            <li>
              <strong className="text-text-primary">Use of the app:</strong>{' '}
              your questions to the assistant, your alerts and your settings.
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          title="2. Where data is processed"
          icon={<Lock className="h-5 w-5 text-accent-500" />}
        >
          <p className="mb-4">
            HELIOS runs in two places, and broker access tokens are encrypted:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[14px]">
            <li>
              <strong className="text-text-primary">Our own AI servers:</strong>{' '}
              some AI explanations are produced by language models that we run
              ourselves.
            </li>
            <li>
              <strong className="text-text-primary">
                Amazon Web Services (AWS):
              </strong>{' '}
              the application and its database run on AWS.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="3. How we use it">
          <p className="mb-4">
            We do not sell your data, and it is never used to train third-party
            models. We use it to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[14px]">
            <li>Show your portfolio and explain what changed.</li>
            <li>
              Answer your questions and send the alerts you set.
            </li>
            <li>
              Find and fix faults, and keep your account secure.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="4. Data retention and deletion">
          <p>
            You can download your data or close your account in Settings. You can
            also ask us to delete your data, and we will remove your active
            records within 30 days.
          </p>
        </LegalSection>

        <LegalSection
          title="5. Privacy questions"
          className="border-t border-border-subtle pt-8"
        >
          <p>
            Write to us at{' '}
            <a
              href={`mailto:${siteConfig.privacyEmail}`}
              className="font-medium text-link-600 hover:underline"
            >
              {siteConfig.privacyEmail}
            </a>
            .
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
