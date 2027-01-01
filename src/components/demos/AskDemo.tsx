import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { HOLDINGS, TODAY, TOTAL, change, rupees } from '@/lib/sample';

const percent = (n: number) => Math.round((Math.abs(n) / TOTAL) * 100);
const [bank, infosys, itc, fund] = HOLDINGS;
const dayPercent = ((Math.abs(TODAY) / (TOTAL - TODAY)) * 100).toFixed(1);

const QUESTIONS: { ask: string; answer: string; rows: string[] }[] = [
  {
    ask: 'Why am I down today?',
    answer: `HDFC Bank fell by ${rupees(bank.today)}. Infosys gained ${rupees(infosys.today)} and ITC lost ${rupees(itc.today)}, so your total is down ${rupees(TODAY)}, or ${dayPercent}%. Your index fund has no new NAV yet.`,
    rows: [bank.name, infosys.name, itc.name],
  },
  {
    ask: 'Am I too concentrated?',
    answer: `HDFC Bank is ${percent(bank.value)}% of your portfolio, the most in any single share. If it falls 10%, your total falls by about ${Math.round(percent(bank.value) / 10)}%.`,
    rows: [bank.name],
  },
  {
    ask: 'What is my largest holding?',
    answer: `Your index fund: ${rupees(fund.value)}, or ${percent(fund.value)}% of the total. HELIOS read it from your CAS statement, not from a broker.`,
    rows: [fund.name],
  },
];

/** Pick a question: the answer appears and the holdings it is about light up. */
export default function AskDemo() {
  const [active, setActive] = useState(0);
  const current = QUESTIONS[active];

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className="flex flex-col items-start gap-2" role="group" aria-label="Sample questions">
          {QUESTIONS.map((q, i) => (
            <button
              key={q.ask}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                'min-h-[48px] rounded-full px-5 text-left text-[16px] font-medium transition-colors',
                i === active
                  ? 'bg-primary-700 text-white'
                  : 'bg-white text-text-primary hover:bg-accent-100'
              )}
            >
              {q.ask}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-7 min-h-[150px]">
          <motion.p
            key={current.ask}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-[52ch] text-[18px] leading-relaxed"
          >
            {current.answer}
          </motion.p>
        </div>
      </div>

      <div>
        <ul>
          {HOLDINGS.map((h) => {
            const lit = current.rows.includes(h.name);
            return (
              <li
                key={h.name}
                className="relative flex items-baseline justify-between gap-4 px-4 py-4"
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: lit ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 origin-left rounded-lg bg-accent-200"
                />
                <span className="relative text-[16px] font-semibold">{h.name}</span>
                <span className="relative text-right text-[16px] tabular-nums">
                  {rupees(h.value)}
                  <span className="block text-[14px] text-text-secondary">{change(h.today)}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 px-4 text-[14px] text-text-secondary">
          Sample data. For education only, not investment advice.
        </p>
      </div>
    </div>
  );
}
