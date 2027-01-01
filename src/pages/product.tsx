import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import AccessDiagram from '@/components/demos/AccessDiagram';
import AlertDemo from '@/components/demos/AlertDemo';
import FallDemo from '@/components/demos/FallDemo';
import SectorDemo from '@/components/demos/SectorDemo';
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

const TITLE = 'HELIOS portfolio app: features and security';
const DESCRIPTION =
  'Connect Zerodha, Upstox, Angel One, Fyers, ICICI Direct or Groww read-only, or upload a CAS statement. HELIOS shows and explains your portfolio.';

// Only capabilities that are live in the app.
const features = [
  {
    title: 'All accounts together',
    description:
      'Zerodha Kite, Upstox, Angel One, Fyers, ICICI Direct and Groww in one portfolio.',
  },
  {
    title: 'CAS statement upload',
    description:
      'Add mutual funds and demat holdings from your Consolidated Account Statement.',
  },
  {
    title: 'Ask CIO',
    description:
      'An AI assistant that explains your own figures in plain language. It does not tell you what to buy or sell.',
  },
  {
    title: 'What-if and paper trading',
    description: 'Try an idea with simulated money before you act on it.',
  },
  {
    title: 'Statements and tax files',
    description:
      'A monthly statement, capital gains and a Schedule 112A file, as PDF or CSV.',
  },
  {
    title: 'Alerts',
    description:
      'Get told when something in your portfolio crosses a level you set.',
  },
  {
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

      <section id="features" className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <h2 className={`${H2} mb-12`}>What you can do with HELIOS</h2>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <dl className="space-y-8">
            {features.map((feature) => (
              <div key={feature.title} className="sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-[18px] font-semibold leading-snug">{feature.title}</dt>
                <dd className="mt-1 max-w-[48ch] text-[16px] leading-relaxed text-text-secondary sm:mt-0">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <AlertDemo />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <h2 className={`${H2} mb-12`}>See it in the app</h2>
        <AppScreens />
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className={`${H2} mb-10`}>How far it has fallen before</h2>
            <FallDemo />
          </div>
          <div>
            <h2 className={`${H2} mb-10`}>Where your money sits</h2>
            <SectorDemo />
          </div>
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

      <section id="security" className="bg-primary-700 py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <h2 className={`${H2} mb-10`}>HELIOS can read. It can never trade.</h2>
            <AccessDiagram />
          </div>
          <ul className="space-y-5 text-[17px] leading-relaxed text-white/85">
            {security.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
