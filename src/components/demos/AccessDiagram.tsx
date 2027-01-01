import { motion } from 'framer-motion';

const show = (delay: number) => ({
  before: { opacity: 0 },
  after: { opacity: 1, transition: { delay, duration: 0.3 } },
});

/** What moves between a broker and HELIOS: holdings come in, orders have no way out. For dark sections. */
export default function AccessDiagram() {
  return (
    <motion.svg
      viewBox="0 0 480 230"
      role="img"
      aria-label="Holdings, prices and trades go from your broker to HELIOS. Nothing goes from HELIOS to your broker as an order."
      className="w-full max-w-[560px]"
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.6 }}
      fontSize="16"
      fill="#fff"
    >
      <rect x="1" y="30" width="120" height="170" rx="14" fill="#17413F" />
      <text x="61" y="120" textAnchor="middle" fontWeight="600">Your broker</text>
      <rect x="359" y="30" width="120" height="170" rx="14" fill="#CFE8E5" />
      <text x="419" y="120" textAnchor="middle" fontWeight="600" fill="#0F2F31">HELIOS</text>

      {['Holdings', 'Prices', 'Trades'].map((label, i) => (
        <g key={label}>
          <line x1="133" x2="347" y1={62 + i * 34} y2={62 + i * 34} stroke="#235552" strokeWidth="2" />
          <motion.g
            variants={{
              before: { x: 0, opacity: 0 },
              after: {
                x: 130,
                opacity: 1,
                transition: { delay: 0.2 + i * 0.35, duration: 1.1, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            <rect x="133" y={49 + i * 34} width="84" height="26" rx="6" fill="#3CB9AE" />
            <text x="175" y={67 + i * 34} textAnchor="middle" fontSize="14" fontWeight="600" fill="#0F2F31">
              {label}
            </text>
          </motion.g>
        </g>
      ))}

      <line x1="251" x2="347" y1="174" y2="174" stroke="#E0A84A" strokeWidth="2" strokeDasharray="5 5" />
      <motion.g
        variants={{
          before: { x: 0, opacity: 0 },
          after: { x: -84, opacity: 1, transition: { delay: 1.6, duration: 0.6, ease: 'easeOut' } },
        }}
      >
        <rect x="263" y="161" width="84" height="26" rx="6" fill="#E0A84A" />
        <text x="305" y="179" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0F2F31">Orders</text>
      </motion.g>
      <motion.g variants={show(2.2)}>
        <line x1="166" x2="166" y1="152" y2="196" stroke="#E0A84A" strokeWidth="5" strokeLinecap="round" />
        <text x="240" y="216" textAnchor="middle" fontSize="14">No order can be sent</text>
      </motion.g>
    </motion.svg>
  );
}
