import { useState } from 'react';
import SampleNote from '@/components/demos/SampleNote';
import { HOLDINGS, TOTAL, rupees } from '@/lib/sample';

const [bank] = HOLDINGS;
const percent = (part: number, whole: number) => Math.round((part / whole) * 100);

/** Drag one holding up or down and see every weight change. */
export default function WhatIfDemo() {
  const [amount, setAmount] = useState(30000);
  const total = TOTAL - bank.value + amount;
  const before = percent(bank.value, TOTAL);
  const after = percent(amount, total);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <label htmlFor="what-if" className="block text-[18px] font-semibold">
          Money in {bank.name}: <span className="tabular-nums">{rupees(amount)}</span>
        </label>
        <input
          id="what-if"
          type="range"
          min={0}
          max={150000}
          step={2000}
          value={amount}
          aria-valuetext={rupees(amount)}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="mt-3 h-11 w-full cursor-pointer accent-accent-600"
        />
        <p className="mt-4 min-h-[110px] max-w-[46ch] text-[18px] leading-relaxed" aria-live="polite">
          {after === before
            ? `${bank.name} stays at ${before}% of this portfolio.`
            : `${bank.name} would go from ${before}% to ${after}% of this portfolio. A 10% fall in it would then move the total by about ${(after / 10).toFixed(1)}%, compared with ${(before / 10).toFixed(1)}% now.`}
        </p>
        <p className="text-[16px] text-text-secondary">Nothing here places an order.</p>
      </div>

      <div>
        <div className="mb-5 flex gap-6 text-[14px] text-text-secondary">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-[#B7791F]" /> Now
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-[#2A62AD]" /> After
          </span>
        </div>
        <ul className="space-y-5">
          {HOLDINGS.map((h) => {
            const bars = [
              ['Now', percent(h.value, TOTAL), 'bg-[#B7791F]'],
              ['After', percent(h === bank ? amount : h.value, total), 'bg-[#2A62AD]'],
            ] as const;
            return (
              <li key={h.name}>
                <p className="mb-1.5 text-[16px] font-semibold">{h.name}</p>
                {bars.map(([label, value, colour]) => (
                  <div key={label} className="mb-0.5 flex items-center gap-3">
                    <span className="sr-only">{label}</span>
                    <span className="h-3 flex-1">
                      <span
                        aria-hidden="true"
                        className={`block h-3 w-full origin-left rounded-r transition-transform duration-300 ease-standard ${colour}`}
                        style={{ transform: `scaleX(${value / 70})` }}
                      />
                    </span>
                    <span className="w-11 text-right text-[14px] tabular-nums">{value}%</span>
                  </div>
                ))}
              </li>
            );
          })}
        </ul>
        <SampleNote />
      </div>
    </div>
  );
}
