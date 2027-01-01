import type { ReactNode } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import AlertDemo from '@/components/demos/AlertDemo';
import FallDemo from '@/components/demos/FallDemo';
import SectorDemo from '@/components/demos/SectorDemo';
import { ButtonLink } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  softwareApplicationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const TITLE = 'Features: one portfolio view, Ask CIO, alerts and what-if';
const DESCRIPTION =
  'See all your Indian broker accounts in one portfolio, ask about any figure, try a change with simulated money and set alerts. Read-only.';

const jsonLd = buildJsonLd(
  organizationSchema(),
  softwareApplicationSchema(),
  webPageSchema({ path: '/features', title: TITLE, description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
  ])
);

/** One group of features beside the demo that shows it. Only capabilities that are live in the app. */
function Group({
  title,
  items,
  children,
  tinted = false,
}: {
  title: string;
  items: [name: string, text: ReactNode][];
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section className={tinted ? 'bg-accent-50' : undefined}>
      <div
        className={`mx-auto grid w-full max-w-[1200px] items-center gap-12 px-4 py-20 sm:px-6 lg:gap-20 lg:px-8 lg:py-28 ${
          tinted ? 'lg:grid-cols-[1.15fr_1fr]' : 'lg:grid-cols-[1fr_1.15fr]'
        }`}
      >
        <div className={tinted ? 'lg:order-2' : undefined}>
          <h2 className="mb-10 text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05]">
            {title}
          </h2>
          <dl className="space-y-7">
            {items.map(([name, text]) => (
              <div key={name}>
                <dt className="text-[19px] font-semibold leading-snug">{name}</dt>
                <dd className="mt-1.5 max-w-[52ch] text-[17px] leading-relaxed text-text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

const textLink = 'font-medium text-accent-600 underline underline-offset-4 hover:text-primary-700';

export default function FeaturesPage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/features" jsonLd={jsonLd} />

      <PageHeader
        title="What you can do with HELIOS"
        lead="Bring your accounts together, understand what changed, and try an idea before you act on it."
      >
        <ButtonLink href={siteConfig.product.url} variant="primary" size="lg">
          Open HELIOS
        </ButtonLink>
      </PageHeader>

      <Group
        title="See all your money in one place"
        items={[
          [
            'All accounts together',
            'Zerodha Kite, Upstox, Angel One, Fyers, ICICI Direct and Groww in one portfolio.',
          ],
          [
            'CAS statement upload',
            'Add mutual funds and demat holdings from your Consolidated Account Statement.',
          ],
          ['Sector mix', 'See how much of your money depends on one part of the market.'],
        ]}
      >
        <SectorDemo />
      </Group>

      <Group
        tinted
        title="Understand what changed"
        items={[
          [
            'Ask CIO',
            'An AI assistant that explains your own figures in plain language. It does not tell you what to buy or sell.',
          ],
          ['Past falls', 'See how far your portfolio has dropped from its highest value, month by month.'],
        ]}
      >
        <FallDemo />
      </Group>

      <Group
        title="Plan, and stay informed"
        items={[
          ['What-if and paper trading', 'Try an idea with simulated money before you act on it.'],
          ['Alerts', 'Get told when something in your portfolio crosses a level you set.'],
          [
            'Statements and tax files',
            <>
              A monthly statement, capital gains and a Schedule 112A file, as PDF or CSV.{' '}
              <Link href="/reports" className={textLink}>See the reports</Link>
            </>,
          ],
          [
            'Free calculators and guides',
            'Brokerage, tax and savings calculators, with short guides for Indian investors.',
          ],
        ]}
      >
        <AlertDemo />
      </Group>

      <ClosingCta />
    </Layout>
  );
}
