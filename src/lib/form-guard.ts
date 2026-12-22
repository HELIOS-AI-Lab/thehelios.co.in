/** Bot checks for /api/contact that need no account, key or cookie (OPS #36). */

const MIN_FILL_MS = 3000;
const HOUR_MS = 60 * 60 * 1000;
const MAX_KEYS = 5000;

/** `elapsed` is ms between page load and submit. Returns what to tell the visitor, or null. */
export function fillTimeError(elapsed: unknown): string | null {
  if (typeof elapsed !== 'number') return 'Please reload the page and try again.';
  return elapsed >= MIN_FILL_MS ? null : 'Please wait a few seconds and try again.';
}

// shortcut: counted in this Worker instance's memory, so a restart or another Cloudflare location
// starts from zero; replace with a Cloudflare rate-limit rule on /api/contact when one is set up.
const counts = new Map<string, { n: number; until: number }>();

/** Counts one submission for `key`; true once more than `max` came in within the hour. */
export function overLimit(key: string, max: number, now = Date.now()): boolean {
  const entry = counts.get(key);
  if (entry && entry.until > now) return ++entry.n > max;
  if (counts.size >= MAX_KEYS) counts.clear();
  counts.set(key, { n: 1, until: now + HOUR_MS });
  return false;
}
