import { ArrowRight } from 'lucide-react';

import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { riseIn } from '@/lib/motion';
import { siteConfig } from '@/lib/site';

/** Closing call to action, shared by the home and product pages. */
export default function ClosingCta() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <Reveal variants={riseIn}>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border-default bg-surface-card p-6 text-center sm:p-10 lg:p-12">
          <h2 className="text-fluid-title mb-4 font-bold">
            See your whole portfolio in one place
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-[15px] text-text-secondary sm:mb-10 sm:text-[16px]">
            HELIOS is live and invite-only. Request access in the app with your
            name and email, and we will write to you when your account is ready.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 [&>*]:w-full sm:[&>*]:w-auto">
            <ButtonLink
              href={siteConfig.product.url}
              variant="primary"
              size="lg"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
            >
              Open HELIOS
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Ask a question
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
