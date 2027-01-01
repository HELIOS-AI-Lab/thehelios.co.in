import { motion } from 'framer-motion';
import SampleNote from '@/components/demos/SampleNote';
import { HOLDINGS, TOTAL } from '@/lib/sample';

const SECTOR: Record<string, string> = {
  'HDFC Bank': 'Banks',
  Infosys: 'IT',
  ITC: 'Consumer goods',
  'Nifty 50 index fund': 'Index fund',
};
const sectors = HOLDINGS.map((h) => ({
  name: SECTOR[h.name],
  weight: Math.round((h.value / TOTAL) * 100),
})).sort((a, b) => b.weight - a.weight);

export default function SectorDemo() {
  return (
    <div>
      <motion.ul
        initial="before"
        whileInView="after"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.12 }}
        className="space-y-6"
      >
        {sectors.map((s) => (
          <motion.li key={s.name}>
            <div className="mb-2 flex justify-between text-[17px]">
              <span className="font-semibold">{s.name}</span>
              <span className="tabular-nums">{s.weight}%</span>
            </div>
            <div aria-hidden="true" className="h-4 bg-primary-50">
              <motion.div
                className="h-4 origin-left rounded-r bg-[#00876F]"
                style={{ width: `${(s.weight / sectors[0].weight) * 100}%` }}
                variants={{
                  before: { scaleX: 0 },
                  after: { scaleX: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
                }}
              />
            </div>
          </motion.li>
        ))}
      </motion.ul>
      <SampleNote />
    </div>
  );
}
