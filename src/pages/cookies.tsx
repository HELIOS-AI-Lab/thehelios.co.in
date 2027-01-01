import React from 'react';

import Seo from '@/components/shared/Seo';
import LegalLayout, { LegalSection } from '@/components/shared/LegalLayout';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const DESCRIPTION =
  'Cookie and tracking technology policy for HELIOS AI Labs — which cookies are essential, what we cache locally, and how to manage your preferences.';

const categories = [
  {
    title: 'Essential and security',
    description:
      'Needed to sign you in, keep your session active and protect forms against misuse. One of them tells this website only that someone is signed in, so the button can say "Portfolio".',
  },
  {
    title: 'Preferences',
    description:
      'Local storage remembers choices you make in the browser, such as closing the cookie notice.',
  },
  {
    title: 'Home page opening',
    description:
      'This website notes when the opening animation last played, so it plays at most once every 5 minutes. The note is deleted when you close the tab.',
  },
];

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({
    path: '/cookies',
    title: 'Cookie Policy',
    description: DESCRIPTION,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Cookie Policy', path: '/cookies' },
  ])
);

export default function CookiesPage() {
  return (
    <>
      <Seo
        title="Cookie Policy"
        description={DESCRIPTION}
        path="/cookies"
        type="article"
        jsonLd={jsonLd}
      />

      <LegalLayout
        title="Cookie Policy"
        effectiveDate="1 January 2027"
        effectiveDateISO="2027-01-01"
      >
        <LegalSection>
          <p className="text-[16px] font-medium text-primary-800">
            HELIOS uses cookies and your browser&rsquo;s local storage. This page
            explains what is stored and why.
          </p>
        </LegalSection>

        <LegalSection title="What we store">
          <dl className="space-y-5">
            {categories.map((category) => (
              <div key={category.title}>
                <dt className="font-semibold text-text-primary">{category.title}</dt>
                <dd>{category.description}</dd>
              </div>
            ))}
          </dl>
        </LegalSection>

        <LegalSection title="Managing your preferences">
          <p className="mb-4">
            You can control cookie settings directly through your browser.
            However, please be aware that disabling{' '}
            <strong>essential cookies</strong> will prevent you from signing in
            to HELIOS.
          </p>
          <p>
            This website has no advertising or visitor-tracking cookies. If that
            changes, we will update this page and ask for your consent first.
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
