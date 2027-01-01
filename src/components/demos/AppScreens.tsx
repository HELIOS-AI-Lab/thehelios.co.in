const screens = [
  {
    file: 'portfolio',
    title: 'Portfolio',
    text: 'Every holding with its value, gain and weight.',
    alt: 'HELIOS portfolio screen: total value, total gain and a table of five demo holdings.',
  },
  {
    file: 'insights',
    title: 'Insights',
    text: 'What your portfolio depends on, in plain sentences.',
    alt: 'HELIOS insights screen: short explanations of concentration, sector mix and past falls.',
  },
  {
    file: 'reports',
    title: 'Reports',
    text: 'Monthly statement and capital gains, ready to download.',
    alt: 'HELIOS reports screen: monthly statement and capital gains with download buttons.',
  },
];

/** Real screens of the live app, taken with its demo portfolio. */
export default function AppScreens() {
  return (
    <>
      <div className="grid gap-12 md:grid-cols-2 md:gap-x-10">
        {screens.map(({ file, title, text, alt }) => (
          <figure key={file} className="first:md:col-span-2">
            <picture>
              <source media="(max-width: 767px)" srcSet={`/app/${file}-phone.webp`} width={780} height={1400} />
              {/* Already compressed, with its own phone version, so next/image adds nothing */}
              <img
                src={`/app/${file}.webp`}
                alt={alt}
                width={1920}
                height={1200}
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border border-border-default max-md:mx-auto max-md:max-w-[320px]"
              />
            </picture>
            <figcaption className="mt-4 text-[16px] leading-relaxed text-text-secondary">
              <strong className="font-semibold text-text-primary">{title}.</strong> {text}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-[14px] text-text-tertiary">Screens from the app with its demo portfolio.</p>
    </>
  );
}
