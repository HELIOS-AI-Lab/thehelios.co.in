import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import SampleNote from '@/components/demos/SampleNote';
import { HOLDINGS, SALES, TOTAL, change, rupees } from '@/lib/sample';

const gain = (s: (typeof SALES)[number]) => s.proceeds - s.cost;
const sum = (long: boolean) => SALES.filter((s) => s.long === long).reduce((n, s) => n + gain(s), 0);
const weight = (value: number) => `${((value / TOTAL) * 100).toFixed(1)}%`;

const REPORTS = [
  {
    name: 'Monthly statement',
    about: 'Holdings at the month end, with that month’s trades, orders and dividends.',
    format: 'PDF or CSV',
    title: 'HELIOS statement, December 2026',
    summary: [['Holdings value', rupees(TOTAL)], ['Dividends', rupees(460)]],
    head: ['Holding', 'Value', 'Weight'],
    rows: HOLDINGS.map((h) => [h.name, rupees(h.value), weight(h.value)]),
  },
  {
    name: 'Capital gains',
    about: 'Each sale matched to its purchase, split into short term and long term.',
    format: 'CSV',
    title: 'Capital gains, FY 2026-27',
    summary: [['Long term', change(sum(true))], ['Short term', change(sum(false))]],
    head: ['Sold', 'Date', 'Gain'],
    rows: SALES.map((s) => [s.name, s.sold, change(gain(s))]),
  },
  {
    name: 'Schedule 112A',
    about: 'Long-term share sales laid out like the schedule in your income tax return, for copying across.',
    format: 'CSV',
    title: 'Schedule 112A, FY 2026-27',
    summary: [['Sales listed', String(SALES.filter((s) => s.long).length)], ['Total gain', change(sum(true))]],
    head: ['Share', 'Sale value', 'Cost'],
    rows: SALES.filter((s) => s.long).map((s) => [s.name, rupees(s.proceeds), rupees(s.cost)]),
  },
  {
    name: 'Holdings',
    about: 'Everything you hold today, ready for your own spreadsheet.',
    format: 'CSV',
    title: 'Holdings today',
    summary: [['Holdings', String(HOLDINGS.length)], ['Value', rupees(TOTAL)]],
    head: ['Holding', 'Account', 'Value'],
    rows: HOLDINGS.map((h) => [h.name, h.source, rupees(h.value)]),
  },
];

/** Pick a report and its sheet slides out of the stack, then fills in row by row. */
export default function ReportDemo() {
  const [active, setActive] = useState(0);
  const report = REPORTS[active];

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div role="group" aria-label="Reports" className="flex flex-col gap-2">
        {REPORTS.map((r, i) => (
          <button
            key={r.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              'rounded-xl px-5 py-4 text-left transition-colors',
              i === active ? 'bg-primary-700 text-white' : 'bg-white/60 hover:bg-white'
            )}
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="text-[19px] font-semibold">{r.name}</span>
              <span className={cn('shrink-0 text-[14px]', i === active ? 'text-white/75' : 'text-text-secondary')}>
                {r.format}
              </span>
            </span>
            <span
              className={cn(
                'mt-1 text-[15px] leading-relaxed lg:block',
                // Phones: only the chosen one, so the sheet stays in view
                i === active ? 'block text-white/80' : 'hidden text-text-secondary'
              )}
            >
              {r.about}
            </span>
          </button>
        ))}
      </div>

      <div>
        <div className="relative min-h-[440px]">
          <div aria-hidden="true" className="absolute inset-0 rotate-[2.5deg] bg-accent-200" />
          <div aria-hidden="true" className="absolute inset-0 -rotate-[1.2deg] bg-accent-100" />
          <motion.div
            key={report.name}
            initial={{ y: 46, rotate: 2.5, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22 }}
            className="relative min-h-[440px] bg-white p-5 shadow-8 sm:p-9"
          >
            <h3 className="font-display text-[24px] font-bold leading-tight tracking-tight">{report.title}</h3>
            <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
              {report.summary.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[14px] text-text-secondary">{label}</dt>
                  <dd className="text-[22px] font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <table className="mt-7 w-full text-[15px]">
              <thead>
                <tr className="border-b-2 border-primary-700 text-left">
                  {report.head.map((h, i) => (
                    <th key={h} scope="col" className={cn('pb-2 font-semibold', i > 0 && 'pl-3 text-right')}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.rows.map((row, r) => (
                  <motion.tr
                    key={row[0]}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + r * 0.14, duration: 0.3 }}
                    className="border-b border-border-default"
                  >
                    {row.map((cell, i) => (
                      <td key={i} className={cn('py-3', i > 0 && 'pl-3 text-right tabular-nums')}>
                        {cell}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
        <SampleNote className="mt-8 text-text-secondary" />
      </div>
    </div>
  );
}
