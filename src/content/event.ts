/* Event facts: the single source of truth for dates, venue and contacts.
   Items marked `proposed` are shown with a "Proposed" tag on the site. */
export const EVENT = {
  name: "iGA Charity Soccer Tournament 2027",
  shortName: "iGA Charity Soccer Tournament",
  organiser: "iGaming AFRIKA Summit",
  city: "Nairobi",

  dateLong: "Thursday 6 May 2027",
  dateShort: "Thu 6 May 2027",
  dayMonth: "6 May",
  /** Kick-off in East Africa Time (UTC+3). TODO(owner): confirm kick-off time. */
  kickoff: "12:30 PM EAT",
  kickoffISO: "2027-05-06T12:30:00+03:00",
  /** TODO(owner): confirm venue. */
  venue: "Goan Gymkhana",
  /** TODO(owner): confirm format. */
  format: "7-a-side, 4 teams",

  summit: "3 to 6 May 2027, Sarit Expo Centre",
  summitShort: "3 to 6 May, Sarit Expo Centre",

  firstTournament: "6 May 2026",
  firstSummitDelegates: "3,000+",

  email: "events@igasummit.com",
  partnershipsTeam: "iGA Summit Partnerships Team",

  /** Main event partner; logo lives in public/img. */
  mainPartner: { name: "Choplife Gaming", year: "2026", logo: "/img/choplife-gaming.png" },
} as const;

/** iGA Summit figures, as published on https://igasummit.com/ */
export const SUMMIT_STATS = [
  { value: "3,000+", label: "Show visits across 3 days" },
  { value: "100+", label: "Attending countries" },
  { value: "500+", label: "Operators attended" },
  { value: "100+", label: "Sponsors and exhibitors" },
] as const;

export const partnerMailto = `mailto:${EVENT.email}?subject=${encodeURIComponent(EVENT.name)}`;

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#teams", label: "Teams" },
  // { href: "#causes", label: "Causes" },
  { href: "#impact", label: "Our Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#partners", label: "Sponsorship" },
  { href: "#register", label: "Register Interest" },
  // { href: "#contact", label: "Contact" },
] as const;
