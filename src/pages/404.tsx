import Link from 'next/link';

import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import PageHeader from '@/components/ui/PageHeader';

const destinations = [
  { href: '/product', label: 'HELIOS', hint: 'The product' },
  { href: '/about', label: 'About', hint: 'The company' },
  { href: '/careers', label: 'Careers', hint: 'Work with us' },
  { href: '/contact', label: 'Contact', hint: 'Questions and support' },
];

export default function NotFoundPage() {
  return (
    <Layout>
      <Seo
        title="Page not found"
        description="This page does not exist. Find the HELIOS product, the company and contact details here."
        path="/404"
        noindex
      />
      <PageHeader
        title="This page does not exist"
        lead="It may have moved, or the link may be out of date. Try one of these."
      />
      <ul className="mx-auto w-full max-w-[1200px] space-y-5 px-4 py-16 sm:px-6 lg:px-8">
        {destinations.map((d) => (
          <li key={d.href} className="text-[18px]">
            <Link href={d.href} className="font-semibold text-accent-600 underline underline-offset-4">
              {d.label}
            </Link>
            <span className="ml-3 text-text-secondary">{d.hint}</span>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
