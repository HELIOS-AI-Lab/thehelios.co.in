import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import { ButtonLink } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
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

      <PageHeader
        title="Build HELIOS with us"
        lead="We are a small team working on one product for Indian investors."
      >
        <ButtonLink href={`mailto:${siteConfig.email}?subject=Careers`} variant="primary" size="lg">
          Write to us
        </ButtonLink>
      </PageHeader>

      <section className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,1.2rem+2vw,2.6rem)] font-bold">What we value</h2>
        <dl className="mt-10 space-y-8">
          {values.map(([title, text]) => (
            <div key={title} className="sm:grid sm:grid-cols-[16rem_1fr] sm:gap-8">
              <dt className="text-[20px] font-semibold">{title}</dt>
              <dd className="mt-1 max-w-[56ch] text-[17px] leading-relaxed text-text-secondary sm:mt-0">
                {text}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 max-w-[60ch] text-[17px] leading-relaxed">
          No open role is listed right now. If this fits you, send a short note
          and a link to your work.
        </p>
      </section>
    </Layout>
  );
}
