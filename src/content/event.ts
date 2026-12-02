/* Event facts: the single source of truth for dates, venue and contacts.
   Items marked `proposed` are shown with a "Proposed" tag on the site. */
export const EVENT = {
  name: "iGA Charity Tournament 2027",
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

  summit: "4 to 6 May 2027, Sarit Expo Centre",

  firstTournament: "6 May 2026",
  firstSummitDelegates: "3,000+",

  email: "info@igasummit.com",
  partnershipsTeam: "iGA Summit Partnerships Team",
} as const;

export const partnerMailto = `mailto:${EVENT.email}?subject=${encodeURIComponent(EVENT.name)}`;

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#teams", label: "Teams" },
  { href: "#causes", label: "Causes" },
  { href: "#impact", label: "Impact" },
  { href: "#gallery", label: "Gallery" },
  // { href: "#partners", label: "Sponsors" },
  { href: "#contact", label: "Contact" },
] as const;
