/**
 * Single source of truth for site-wide identity, URLs and social profiles.
 * Consumed by <Seo />, the JSON-LD builders, the sitemap and the footer so
 * these values never drift apart across pages.
 */

export const siteConfig = {
  name: 'HELIOS AI Labs',
  legalName: 'HELIOS AI Labs Private Limited',
  shortName: 'HELIOS',
  url: 'https://heliosailabs.com',
  locale: 'en_IN',
  description:
    'HELIOS AI Labs makes HELIOS, a read-only portfolio app for Indian investors. See every broker account in one view, with plain answers about your own holdings.',
  tagline: 'Your whole portfolio, explained',
  founded: '2026-05-18',
  email: 'contact@heliosailabs.com',
  supportEmail: 'support@heliosailabs.com',
  securityEmail: 'security@heliosailabs.com',
  privacyEmail: 'privacy@heliosailabs.com',
  ogImage: '/og-image.png',
  address: {
    locality: 'Bejjanki',
    region: 'Telangana',
    postalCode: '505528',
    country: 'IN',
  },
  founder: {
    name: 'Srikanth Bommaraveni',
    linkedin: 'https://www.linkedin.com/in/srikanth-bommaraveni/',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/company/heliosailabs/',
    x: 'https://x.com/heliosailabs',
    github: 'https://github.com/HELIOS-AI-Lab/',
  },
  product: {
    // Moves to portfolio.heliosailabs.com once the app answers there.
    url: 'https://portfolio.thehelios.co.in/',
  },
} as const;

/**
 * Every indexable route, with the priority/change frequency used by the sitemap.
 * Add a page here when you add a route — the sitemap is generated from this list.
 */
export const siteRoutes = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/product', priority: 0.9, changefreq: 'weekly' },
  { path: '/features', priority: 0.9, changefreq: 'weekly' },
  { path: '/security', priority: 0.8, changefreq: 'monthly' },
  { path: '/reports', priority: 0.8, changefreq: 'monthly' },
  { path: '/about', priority: 0.8, changefreq: 'monthly' },
  { path: '/careers', priority: 0.5, changefreq: 'monthly' },
  { path: '/contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly' },
  { path: '/cookies', priority: 0.3, changefreq: 'yearly' },
] as const;

/** Resolves a route or asset path against the canonical origin. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, siteConfig.url).toString();
}
