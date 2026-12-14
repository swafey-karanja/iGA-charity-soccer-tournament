import { EVENT } from "@/content/event";
import { SEO, SITE_URL } from "@/content/site";
import { TEAMS } from "@/content/teams";

/**
 * JSON-LD for search engines: the organiser, the website and the tournament as a SportsEvent.
 * Venue and kick-off are proposed (see event.ts); the description says so, as the page does.
 * Test with https://search.google.com/test/rich-results once the site is live.
 */
export default function StructuredData() {
  const orgId = `${SITE_URL}/#organization`;
  const eventId = `${SITE_URL}/#event`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: EVENT.organiser,
        alternateName: "iGA Summit",
        url: SEO.organiserUrl,
        logo: `${SITE_URL}/assets/iga-favicon.png`,
        email: EVENT.email,
        ...(SEO.sameAs.length ? { sameAs: SEO.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SEO.siteName,
        description: SEO.description,
        inLanguage: "en",
        publisher: { "@id": orgId },
        about: { "@id": eventId },
      },
      {
        "@type": "SportsEvent",
        "@id": eventId,
        name: EVENT.name,
        description: `${SEO.description} Venue, kick-off and format are proposed and subject to confirmation.`,
        url: `${SITE_URL}/`,
        image: [`${SITE_URL}/img/p1.jpg`, `${SITE_URL}/img/p7.jpg`, `${SITE_URL}/img/p2.jpg`],
        sport: "Soccer",
        startDate: EVENT.kickoffISO,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        isAccessibleForFree: true,
        location: {
          "@type": "Place",
          name: EVENT.venue,
          address: {
            "@type": "PostalAddress",
            addressLocality: EVENT.city,
            addressCountry: "KE",
          },
        },
        organizer: { "@id": orgId },
        competitor: TEAMS.map((t) => ({
          "@type": "SportsTeam",
          name: t.name,
          description: `${t.colour} kit. Swahili for ${t.meaning}.`,
        })),
        superEvent: {
          "@type": "BusinessEvent",
          name: "iGaming AFRIKA Summit 2027",
          startDate: "2027-05-03",
          endDate: "2027-05-06",
          url: SEO.organiserUrl,
          location: {
            "@type": "Place",
            name: "Sarit Expo Centre",
            address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
          },
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
