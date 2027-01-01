import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useInView } from 'framer-motion';
import { HOLDINGS, SOURCES, TODAY, TOTAL, change, rupees } from '@/lib/sample';

type Holding = (typeof HOLDINGS)[number];

const MOVE = { type: 'spring', stiffness: 170, damping: 26 } as const;

function Row({ holding, merged }: { holding: Holding; merged: boolean }) {
  return (
    <motion.li
      layoutId={holding.name}
      transition={MOVE}
      className="flex items-baseline justify-between gap-4 rounded-md bg-white px-3 py-2.5"
    >
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold">{holding.name}</span>
        {merged && <span className="block text-[13px] text-text-tertiary">{holding.source}</span>}
      </span>
      <span className="shrink-0 text-[15px] tabular-nums">{rupees(holding.value)}</span>
    </motion.li>
  );
}

/**
 * The product in one movement: holdings leave their separate accounts and
 * settle into one portfolio. Plays once when it comes into view; the button replays it.
 */
export default function MergeDemo() {
  const [merged, setMerged] = useState(false);

  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setMerged(true), 1000);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <LayoutGroup>
      <div ref={box} className="text-text-primary">
        <div className="min-h-[440px]">
          {merged ? (
            <div className="rounded-2xl bg-accent-100 p-4 sm:p-5">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mb-4 px-1"
              >
                <p className="text-[15px] text-text-secondary">Your portfolio</p>
                <p className="font-display text-[40px] font-bold leading-tight tracking-tight tabular-nums">
                  {rupees(TOTAL)}
                </p>
                <p className="text-[15px] text-error-700">{change(TODAY)} today</p>
              </motion.div>
              <ul className="space-y-1.5">
                {HOLDINGS.map((h) => (
                  <Row key={h.name} holding={h} merged />
                ))}
              </ul>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.4 }}
                className="mt-4 px-1 text-[15px] leading-relaxed"
              >
                HDFC Bank caused most of today&rsquo;s fall.
              </motion.p>
            </div>
          ) : (
            <div className="space-y-4">
              {SOURCES.map((source, i) => (
                <div
                  key={source}
                  className="rounded-2xl bg-white/10 p-3"
                  style={{ marginLeft: `${i * 7}%`, marginRight: `${(2 - i) * 7}%` }}
                >
                  <p className="mb-2 px-1 text-[14px] font-medium text-white">{source}</p>
                  <ul className="space-y-1.5">
                    {HOLDINGS.filter((h) => h.source === source).map((h) => (
                      <Row key={h.name} holding={h} merged={false} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 px-1 text-[14px] text-white/75">
          <span>Sample data</span>
          <button
            type="button"
            onClick={() => setMerged((m) => !m)}
            className="min-h-[44px] font-medium text-white underline underline-offset-4"
          >
            {merged ? 'Show separate accounts' : 'Bring together'}
          </button>
        </div>
      </div>
    </LayoutGroup>
  );
}
