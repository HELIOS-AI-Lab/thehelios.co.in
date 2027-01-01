/** One made-up portfolio used by the demos. Totals are computed, so they always add up. */
export const SOURCES = ['Zerodha', 'Groww', 'CAS statement'] as const;

export const HOLDINGS = [
  { name: 'HDFC Bank', source: 'Zerodha', value: 62000, today: -1100 },
  { name: 'Infosys', source: 'Zerodha', value: 36000, today: 200 },
  { name: 'ITC', source: 'Groww', value: 24000, today: -100 },
  { name: 'Nifty 50 index fund', source: 'CAS statement', value: 78000, today: 0 },
] as const;

export const TOTAL = HOLDINGS.reduce((sum, h) => sum + h.value, 0);
export const TODAY = HOLDINGS.reduce((sum, h) => sum + h.today, 0);

export const rupees = (n: number) => `₹${Math.abs(n).toLocaleString('en-IN')}`;
export const change = (n: number) => (n === 0 ? 'No change' : `${n < 0 ? '−' : '+'}${rupees(n)}`);
