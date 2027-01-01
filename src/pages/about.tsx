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
  'HELIOS AI Labs Private Limited is the Indian product company behind HELIOS, a read-only portfolio app that explains your investments in plain language.';

const H2 = 'mb-6 text-[clamp(1.75rem,1.2rem+2vw,2.6rem)] font-bold leading-[1.08]';

const { founder } = siteConfig;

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

const team = [
  ['Cloud', 'AWS and Azure: migration, cloud security and day-to-day operations.'],
  ['DevOps', 'Automated pipelines, infrastructure as code, Docker and Kubernetes.'],
  ['Software development', 'The HELIOS web app and the broker connections behind it.'],
  ['Databases', 'SQL and NoSQL: design, performance tuning, backup and recovery.'],
  ['AI and machine learning', 'The models and automation behind the explanations in HELIOS.'],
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

      <PageHeader
        title="The company behind HELIOS"
        lead="We build one product: the app that shows Indian investors their whole portfolio and explains it in plain language."
      />

      <section className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <h2 className={H2}>
            Your accounts never show the full picture
          </h2>
          <div className="space-y-4 text-[17px] leading-relaxed text-text-secondary">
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
        <dl className="h-fit rounded-2xl bg-accent-50 px-6 py-3">
          {facts.map(([label, value]) => (
            <div key={label} className="py-4">
              <dt className="text-[14px] text-text-tertiary">
                {label}
              </dt>
              <dd className="mt-1 text-[15px] font-medium text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-12 px-4 pb-16 sm:px-6 md:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8 lg:pb-20">
        <div>
          <h2 className={H2}>Founder</h2>
          <p className="text-[20px] font-semibold">{founder.name}</p>
          <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-text-secondary">
            AI architect and machine learning researcher. Leads the development of HELIOS.
          </p>
          <a
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block py-1 text-[16px] font-medium text-accent-600 underline underline-offset-4 hover:text-primary-700"
          >
            LinkedIn profile<span className="sr-only"> of {founder.name} (opens in a new tab)</span>
          </a>
        </div>
        <div>
          <h2 className={H2}>What our team works on</h2>
          <dl className="space-y-5">
            {team.map(([area, text]) => (
              <div key={area} className="sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-[17px] font-semibold leading-snug">{area}</dt>
                <dd className="mt-1 text-[16px] leading-relaxed text-text-secondary sm:mt-0">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <ButtonLink href="/product" variant="primary" size="lg">
          See the product
        </ButtonLink>
      </section>
    </Layout>
  );
}
