import type { MetadataRoute } from "next";
import { EVENT } from "@/content/event";
import { SEO } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: EVENT.name,
    short_name: "iGA Charity",
    description: SEO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1A3A28",
    lang: "en",
    categories: ["sports", "events"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
