import { motion } from 'framer-motion';

/** January 2027 starts on a Friday: four empty cells before the 1st, weeks starting Monday. */
const CELLS = [...Array(4).fill(0), ...Array.from({ length: 31 }, (_, i) => i + 1)];

/** A calendar month: the statement lands on the 1st. */
export default function MonthDemo() {
  return (
    <motion.div
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.5 }}
      role="img"
      aria-label="Calendar for January 2027. The December statement arrives by email on the 1st."
      className="mx-auto w-full max-w-[460px]"
    >
      <p className="mb-4 text-[18px] font-semibold text-white">January 2027</p>
      <div className="grid grid-cols-7 gap-1.5">
        {CELLS.map((day, i) =>
          day === 1 ? (
            <div key={i} className="relative aspect-square">
              <motion.div
                variants={{
                  before: { scale: 0.6, opacity: 0 },
                  after: { scale: 1, opacity: 1, transition: { delay: 0.3, type: 'spring', stiffness: 260, damping: 16 } },
                }}
                className="flex h-full items-center justify-center rounded-lg bg-accent-500 text-[17px] font-bold text-primary-700"
              >
                1
              </motion.div>
              <motion.div
                variants={{
                  before: { opacity: 0, y: -36 },
                  after: { opacity: 1, y: 0, transition: { delay: 0.7, type: 'spring', stiffness: 140, damping: 15 } },
                }}
                className="absolute right-0 top-[115%] z-10 w-[230px] rounded-lg bg-white px-4 py-3 text-left shadow-8"
              >
                <p className="text-[15px] font-semibold text-text-primary">Your December statement</p>
                <p className="text-[14px] text-text-secondary">PDF attached</p>
              </motion.div>
            </div>
          ) : (
            <div
              key={i}
              className={`flex aspect-square items-center justify-center rounded-lg text-[15px] text-white/70 ${day ? 'bg-white/5' : ''}`}
            >
              {day || ''}
            </div>
          )
        )}
      </div>
    </motion.div>
  );
}
