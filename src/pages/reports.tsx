import Layout from '@/components/layout/Layout';
import Seo from '@/components/shared/Seo';
import ClosingCta from '@/components/shared/ClosingCta';
import MonthDemo from '@/components/demos/MonthDemo';
import ReportDemo from '@/components/demos/ReportDemo';
import PageHeader from '@/components/ui/PageHeader';
import {
  breadcrumbSchema,
  buildJsonLd,
  organizationSchema,
  webPageSchema,
} from '@/lib/structured-data';

const TITLE = 'Reports: statements, capital gains and Schedule 112A';
const DESCRIPTION =
  'HELIOS makes a monthly portfolio statement, a capital gains report and a Schedule 112A file from your own broker accounts, as PDF or CSV.';

const jsonLd = buildJsonLd(
  organizationSchema(),
  webPageSchema({ path: '/reports', title: TITLE, description: DESCRIPTION }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Reports', path: '/reports' },
  ])
);

export default function ReportsPage() {
  return (
    <Layout>
      <Seo title={TITLE} description={DESCRIPTION} path="/reports" jsonLd={jsonLd} />

      <PageHeader
        title="Reports from all your accounts"
        lead="A monthly statement, your capital gains and a Schedule 112A file, made from the accounts you connect."
      />

      <section className="overflow-hidden bg-accent-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05] lg:mb-14">
            Choose a report to see it
          </h2>
          <ReportDemo />
        </div>
      </section>

      <section className="overflow-hidden bg-primary-700 py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <h2 className="text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05]">
              Your statement arrives on the 1st
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-white/80">
              HELIOS emails last month&rsquo;s statement as a PDF. You can turn this
              off in Settings and download any month yourself.
            </p>
          </div>
          <MonthDemo />
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
