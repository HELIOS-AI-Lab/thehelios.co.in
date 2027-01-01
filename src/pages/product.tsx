import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import AppScreens from '@/components/demos/AppScreens';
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

const TITLE = 'HELIOS portfolio app: how it works';
const DESCRIPTION =
  'Connect Zerodha, Upstox, Angel One, Fyers, ICICI Direct or Groww read-only, or upload a CAS statement. HELIOS shows and explains your portfolio.';

// The ids keep old /product#features and /product#security links working.
const more = [
  {
    id: 'features',
    href: '/features',
    title: 'Features',
    text: 'All accounts together, Ask CIO, what-if, alerts and free calculators.',
  },
  {
    id: 'security',
    href: '/security',
    title: 'Security',
    text: 'Read-only access, encrypted broker tokens and control over your data.',
  },
  {
    id: 'reports',
    href: '/reports',
    title: 'Reports',
    text: 'A monthly statement, capital gains and a Schedule 112A file.',
  },
];

const steps = [
  ['Request access', 'HELIOS is invite-only for now. Send your name and email in the app.'],
  ['Connect an account', 'Link a broker with read-only access, or upload a CAS statement.'],
  ['Read and ask', 'See what changed and why, and ask about any figure.'],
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

const H2 = 'text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05]';

export default function ProductPage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/product" jsonLd={jsonLd} />

      <PageHeader
        title="Every account in one clear view"
        lead="HELIOS is a web app that reads your broker accounts and statements, shows them as one portfolio, and explains what moved and why."
      >
        <ButtonLink href={siteConfig.product.url} variant="primary" size="lg">
          Open HELIOS
        </ButtonLink>
      </PageHeader>

      <section className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <h2 className={`${H2} mb-12`}>See it in the app</h2>
        <AppScreens />
      </section>

      <section className="bg-primary-700 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className={`${H2} mb-10`}>Look closer</h2>
          <ul className="border-t border-white/20">
            {more.map(({ id, href, title, text }) => (
              <li key={id} id={id} className="border-b border-white/20">
                <Link
                  href={href}
                  className="group grid items-center gap-2 py-7 sm:grid-cols-[14rem_1fr_auto] sm:gap-8 lg:py-9"
                >
                  <span className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-bold leading-none tracking-tight">
                    {title}
                  </span>
                  <span className="text-[17px] leading-relaxed text-white/80">{text}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-6 w-6 text-accent-500 transition-transform duration-300 ease-standard group-hover:translate-x-1.5 max-sm:hidden"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-accent-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className={`${H2} mb-12`}>From sign-up to your first answer</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="font-display text-[56px] font-bold leading-none text-accent-600">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-[20px] font-semibold">{title}</h3>
                <p className="mt-2 max-w-[36ch] text-[16px] leading-relaxed text-text-secondary">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
