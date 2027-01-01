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

/** Month-end value of the sample holdings, in rupees. The last point is today. */
export const HISTORY = [
  ['Jan 2026', 168000], ['Feb 2026', 174000], ['Mar 2026', 181000], ['Apr 2026', 190000],
  ['May 2026', 186000], ['Jun 2026', 172000], ['Jul 2026', 165000], ['Aug 2026', 170000],
  ['Sep 2026', 179000], ['Oct 2026', 188000], ['Nov 2026', 196000], ['Dec 2026', 201000],
  ['Today', TOTAL],
] as const;

/** Sales in FY 2026-27. Held over 12 months counts as long term for listed shares. */
export const SALES = [
  { name: 'Tata Power', bought: '10 Jun 2024', sold: '14 Aug 2026', cost: 30000, proceeds: 36500, long: true },
  { name: 'Wipro', bought: '3 Feb 2026', sold: '21 Sep 2026', cost: 12000, proceeds: 11200, long: false },
] as const;
