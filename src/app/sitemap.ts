import type { MetadataRoute } from "next";
import { LAST_UPDATED, SITE_URL } from "@/content/site";

/* One-page site for now. Add an entry here for each new route (e.g. /causes, /sponsors). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/img/p1.jpg`, `${SITE_URL}/img/p7.jpg`, `${SITE_URL}/img/p2.jpg`],
    },
  ];
}
