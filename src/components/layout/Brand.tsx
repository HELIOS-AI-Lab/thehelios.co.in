import Image from 'next/image';
import Link from 'next/link';

/** Logo and company name, for the dark navbar and footer. */
export default function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/" className="flex w-fit items-center gap-3">
      {/* The file is a disc on a black square: the round crop and zoom leave only the disc */}
      <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
        <Image
          src="/assets/helios-ai-logo-256.png"
          alt=""
          width={256}
          height={256}
          sizes="40px"
          className="h-full w-full scale-[1.14]"
          priority={priority}
        />
      </span>
      <span className="whitespace-nowrap font-display text-[19px] font-bold leading-none tracking-tight">
        HELIOS AI Labs
      </span>
    </Link>
  );
}
