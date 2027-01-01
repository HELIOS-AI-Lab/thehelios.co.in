import { useState } from 'react';
import { motion } from 'framer-motion';
import SampleNote from '@/components/demos/SampleNote';
import { HISTORY, rupees } from '@/lib/sample';

const W = 640;
const H = 240;
const LOW = 155000;
const HIGH = 210000;
const x = (i: number) => (i / (HISTORY.length - 1)) * W;
const y = (v: number) => H - ((v - LOW) / (HIGH - LOW)) * H;

const values = HISTORY.map(([, v]) => v as number);
const peakUpTo = (i: number) => Math.max(...values.slice(0, i + 1));
const falls = values.map((v, i) => (1 - v / peakUpTo(i)) * 100);
const worst = falls.indexOf(Math.max(...falls));
const peak = values.indexOf(peakUpTo(worst));
const LINE = values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');

/** A year of value: the line draws itself, then the worst fall is marked. Drag to read any month. */
export default function FallDemo() {
  const [at, setAt] = useState(worst);

  return (
    <motion.div initial="before" whileInView="after" viewport={{ once: true, amount: 0.4 }}>
      <div className="flex items-end justify-between gap-4" aria-live="polite">
        <p>
          <span className="block text-[15px] text-text-secondary">{HISTORY[at][0]}</span>
          <span className="font-display text-[32px] font-bold leading-tight tracking-tight tabular-nums">
            {rupees(values[at])}
          </span>
        </p>
        <p className="pb-1 text-right text-[15px] text-text-secondary">
          {falls[at] < 0.05 ? 'At its high' : `${falls[at].toFixed(1)}% below its high`}
        </p>
      </div>

      <svg viewBox={`-8 -8 ${W + 16} ${H + 16}`} className="mt-4 w-full overflow-visible" aria-hidden="true">
        <motion.rect
          x={x(peak)}
          y={y(values[peak])}
          width={x(worst) - x(peak)}
          height={y(values[worst]) - y(values[peak])}
          fill="#B7791F"
          variants={{ before: { opacity: 0 }, after: { opacity: 0.18, transition: { delay: 1.7, duration: 0.5 } } }}
        />
        <line x1="0" x2={W} y1={H} y2={H} stroke="#BFD1D0" />
        <motion.path
          d={LINE}
          fill="none"
          stroke="#00876F"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            before: { pathLength: 0 },
            after: { pathLength: 1, transition: { duration: 1.7, ease: 'easeInOut' } },
          }}
        />
        <line x1={x(at)} x2={x(at)} y1="0" y2={H} stroke="#557473" strokeDasharray="4 4" />
        <circle cx={x(at)} cy={y(values[at])} r="7" fill="#00876F" stroke="#fff" strokeWidth="2" />
      </svg>

      <input
        type="range"
        min={0}
        max={HISTORY.length - 1}
        value={at}
        aria-label="Month"
        aria-valuetext={`${HISTORY[at][0]}, ${rupees(values[at])}, ${falls[at].toFixed(1)}% below its high`}
        onChange={(e) => setAt(Number(e.target.value))}
        className="h-11 w-full cursor-pointer accent-accent-600"
      />
      <p className="max-w-[52ch] text-[17px] leading-relaxed">
        Over the past year these holdings fell at most {falls[worst].toFixed(1)}% from a
        previous high, between {HISTORY[peak][0]} and {HISTORY[worst][0]}.
      </p>
      <SampleNote />
    </motion.div>
  );
}
