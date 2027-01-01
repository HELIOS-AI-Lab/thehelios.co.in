import type { ReactNode } from 'react';

/** Title block for the inner pages. */
export default function PageHeader({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  /** Buttons. */
  children?: ReactNode;
}) {
  return (
    <section className="bg-primary-700 text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <h1 className="max-w-[18ch] text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] font-bold leading-[1.02]">
          {title}
        </h1>
        <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-white/80 sm:text-[19px]">
          {lead}
        </p>
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}
