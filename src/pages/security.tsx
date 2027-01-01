import Link from 'next/link';
import { Check, X } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import AccessDiagram from '@/components/demos/AccessDiagram';
import { siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const TITLE = 'Security: read-only access to your broker accounts';
const DESCRIPTION =
  'HELIOS reads your broker accounts and can never place an order. How we encrypt broker tokens, separate accounts and handle your data.';

// Every line here is also true of the live app or stated in the privacy policy.
const can = [
  'Read your holdings, positions, orders and funds',
  'Read the CAS statements you upload',
  'Explain your figures and send the alerts you set',
];
const cannot = [
  'Place, change or cancel an order',
  'Show one person the accounts of another',
  'Send your broker tokens to a browser',
];

const protection = [
  ['Broker tokens', 'Encrypted on our servers and never sent to your browser.'],
  ['Your own accounts only', 'Every request is checked, so each person sees only their own accounts.'],
  [
    'Where it runs',
    'The app and its database run on Amazon Web Services. Some AI explanations come from language models on our own servers.',
  ],
  ['No sale of data', 'We do not sell your data, and it is never used to train third-party models.'],
  [
    'Your way out',
    'Download your data or close your account in Settings at any time. If you ask us to delete your data, we remove your active records within 30 days.',
  ],
];

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({ path: '/security', title: TITLE, description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Security', path: '/security' },
  ])
);

const H2 = 'text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05]';
const textLink = 'font-medium text-accent-600 underline underline-offset-4 hover:text-primary-700';

export default function SecurityPage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/security" jsonLd={jsonLd} />

      <section className="bg-primary-700 text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
          <div>
            <h1 className="text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] font-bold leading-[1.02]">
              HELIOS can read. It can never trade.
            </h1>
            <p className="mt-6 max-w-[50ch] text-[17px] leading-relaxed text-white/80 sm:text-[19px]">
              No code in HELIOS places, changes or cancels an order, and an
              automated test stops the build if any appears.
            </p>
          </div>
          <AccessDiagram />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1200px] gap-14 px-4 py-20 sm:px-6 md:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
        <div>
          <h2 className={`${H2} mb-8`}>What HELIOS can do</h2>
          <ul className="space-y-5 text-[18px] leading-relaxed">
            {can.map((line) => (
              <li key={line} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent-600" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={`${H2} mb-8`}>What it can never do</h2>
          <ul className="space-y-5 text-[18px] leading-relaxed">
            {cannot.map((line) => (
              <li key={line} className="flex gap-3">
                <X aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-error-700" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-accent-50 py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8">
          <h2 className={H2}>How we protect your data</h2>
          <div>
            <dl className="space-y-8">
              {protection.map(([name, text]) => (
                <div key={name} className="sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-[18px] font-semibold leading-snug">{name}</dt>
                  <dd className="mt-1 max-w-[52ch] text-[17px] leading-relaxed text-text-secondary sm:mt-0">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-[17px]">
              <Link href="/privacy" className={textLink}>Read the privacy policy</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <h2 className={H2}>Found a security problem?</h2>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-text-secondary">
          Write to{' '}
          <a href={`mailto:${siteConfig.securityEmail}`} className={textLink}>{siteConfig.securityEmail}</a>{' '}
          with the steps to repeat it. Please don&rsquo;t include passwords or
          other people&rsquo;s data.
        </p>
      </section>

      <ClosingCta />
    </Layout>
  );
}
