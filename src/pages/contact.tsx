import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ContactForm from '@/components/shared/ContactForm';
import { absoluteUrl, siteConfig } from '@/lib/site';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const DESCRIPTION =
  'Product questions, access requests or help with your HELIOS account: write to the team at HELIOS AI Labs.';

const jsonLd = buildJsonLd(
  organizationSchema(),
  {
    '@type': 'ContactPage',
    '@id': `${absoluteUrl('/contact')}#webpage`,
    url: absoluteUrl('/contact'),
    name: 'Contact HELIOS AI Labs',
    description: DESCRIPTION,
    mainEntity: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteConfig.supportEmail,
      areaServed: 'IN',
      availableLanguage: ['English'],
    },
  },
  webPageSchema({
    path: '/contact',
    title: 'Contact',
    description: DESCRIPTION,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ])
);

const channels = [
  ['General questions', siteConfig.email],
  ['Help with your account', siteConfig.supportEmail],
  ['Privacy', siteConfig.privacyEmail],
];

export default function ContactPage() {
  return (
    <Layout>
      <Seo title="Contact" description={DESCRIPTION} path="/contact" jsonLd={jsonLd} />

      <section className="mx-auto grid w-full max-w-[1200px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <h1 className="text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] font-bold leading-[1.02]">
            Write to us
          </h1>
          <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-text-secondary">
            Product questions, access requests or help with your HELIOS account.
            We reply by email.
          </p>
          <dl className="mt-10 space-y-6">
            {channels.map(([label, email]) => (
              <div key={label}>
                <dt className="text-[15px] text-text-tertiary">{label}</dt>
                <dd className="text-[18px] font-medium">
                  <a href={`mailto:${email}`} className="text-accent-600 underline underline-offset-4">
                    {email}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-[15px] text-text-tertiary">Registered address</dt>
              <dd className="text-[18px] font-medium">
                {siteConfig.address.locality}, {siteConfig.address.region}{' '}
                {siteConfig.address.postalCode}, India
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl bg-accent-50 p-5 sm:p-8">
          <h2 className="mb-6 text-[26px] font-bold">Send a message</h2>
          <ContactForm variant="general" />
        </div>
      </section>
    </Layout>
  );
}
