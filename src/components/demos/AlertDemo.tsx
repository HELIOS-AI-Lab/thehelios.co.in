import { motion } from 'framer-motion';

const LINE = 'M0 52 L40 60 L80 44 L120 66 L160 58 L200 84 L240 78 L280 104 L320 128';
const LEVEL = 110;

/** A price line draws itself, crosses the chosen level, and the alert appears. */
export default function AlertDemo() {
  return (
    <motion.figure
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.6 }}
      className="rounded-2xl bg-primary-50 p-5 sm:p-7"
    >
      <svg viewBox="0 0 340 150" className="w-full overflow-visible" aria-hidden="true">
        <line x1="0" x2="340" y1={LEVEL} y2={LEVEL} stroke="#8A5A12" strokeWidth="1.5" strokeDasharray="5 5" />
        <text x="0" y={LEVEL + 18} fontSize="12" fill="#8A5A12">
          Your level: ₹1,500
        </text>
        <motion.path
          d={LINE}
          fill="none"
          stroke="#0B7A75"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            before: { pathLength: 0 },
            after: { pathLength: 1, transition: { duration: 1.8, ease: 'easeInOut' } },
          }}
        />
        <motion.circle
          cx="320"
          cy="128"
          r="6"
          fill="#0B7A75"
          variants={{
            before: { opacity: 0, scale: 0 },
            after: { opacity: 1, scale: 1, transition: { delay: 1.75, type: 'spring', stiffness: 300, damping: 16 } },
          }}
        />
      </svg>
      <motion.figcaption
        variants={{
          before: { opacity: 0, y: 10 },
          after: { opacity: 1, y: 0, transition: { delay: 1.95, duration: 0.35 } },
        }}
        className="mt-4 rounded-lg bg-white px-4 py-3 text-[15px] leading-relaxed"
      >
        Infosys went below ₹1,500, the level you set. This is information, not
        advice to buy or sell.
        <span className="mt-1 block text-[13px] text-text-secondary">Sample data</span>
      </motion.figcaption>
    </motion.figure>
  );
}
