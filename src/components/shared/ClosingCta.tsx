import { ButtonLink } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site';

/** Closing call to action, shared by the home and product pages. */
export default function ClosingCta() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <h2 className="max-w-[20ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.05]">
        HELIOS is live, by invitation
      </h2>
      <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-text-secondary">
        Request access in the app with your name and email. We review each
        request and write to you when your account is ready.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={siteConfig.product.url} variant="primary" size="lg">
          Request access
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary" size="lg">
          Ask a question
        </ButtonLink>
      </div>
    </section>
  );
}
