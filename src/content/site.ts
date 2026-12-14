import { EVENT } from "@/content/event";

/**
 * Site-wide SEO settings: the domain, page copy for search and social cards, and keywords.
 * Canonical links, the sitemap, robots.txt, Open Graph URLs and structured data all use SITE_URL.
 */
export const SITE_URL = "https://www.igacharitygame.com";

/** Date the page content last changed; used by the sitemap. Update when you change content. */
export const LAST_UPDATED = "2026-12-14";

export const SEO = {
  siteName: EVENT.name,
  /** Shown in search results and browser tabs: keep it under about 60 characters. */
  title: `${EVENT.name} | Charity Football in ${EVENT.city}`,
  /** Search result snippet: keep it under about 160 characters. */
  description:
    `Seven-a-side charity football in ${EVENT.city} on ${EVENT.dateLong}, on the final day of the iGaming AFRIKA Summit. ` +
    "Raising funds for water, education and health projects.",
  /** Shorter line for Facebook, LinkedIn, WhatsApp and X cards. */
  socialDescription:
    `Charity football in ${EVENT.city}, ${EVENT.dateLong}: former national-team players, coaches and iGA Summit delegates ` +
    "on one pitch for water, education and health projects.",
  locale: "en_KE",
  keywords: [
    "iGA Charity Soccer Tournament",
    "iGA Charity Tournament 2027",
    "iGaming AFRIKA Summit",
    "iGA Summit 2027",
    "charity football Nairobi",
    "charity soccer tournament Kenya",
    "seven-a-side football Nairobi",
    "7-a-side charity tournament",
    "corporate football tournament Nairobi",
    "Goan Gymkhana",
    "Sarit Expo Centre",
    "football for charity Kenya",
    "water and sanitation projects Kenya",
    "education and health fundraising",
    "sponsor a charity football event",
    "iGaming Africa",
    "former national-team footballers",
  ],
  /** iGA Summit's public profiles. TODO(owner): add the tournament's own social links when they exist. */
  organiserUrl: "https://igasummit.com",
  sameAs: [] as string[],
  /** X (Twitter) handle for cards, e.g. "@igasummit". TODO(owner): fill in, or leave empty. */
  twitterHandle: "@iGASummit",
} as const;
