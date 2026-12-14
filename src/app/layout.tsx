import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Barlow, Barlow_Condensed, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StructuredData from "@/components/StructuredData";
import { EVENT } from "@/content/event";
import { SEO, SITE_URL } from "@/content/site";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

/* Wide grotesk and italic serif used in the final call to action */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO.title,
    template: `%s | ${SEO.siteName}`,
  },
  description: SEO.description,
  applicationName: SEO.siteName,
  keywords: [...SEO.keywords],
  authors: [{ name: EVENT.organiser, url: SEO.organiserUrl }],
  creator: EVENT.organiser,
  publisher: EVENT.organiser,
  category: "Sports",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
  /* og:image and twitter:image come from app/opengraph-image.jpg and app/twitter-image.jpg */
  openGraph: {
    type: "website",
    url: "/",
    siteName: SEO.siteName,
    title: SEO.title,
    description: SEO.socialDescription,
    locale: SEO.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.socialDescription,
    ...(SEO.twitterHandle ? { site: SEO.twitterHandle, creator: SEO.twitterHandle } : {}),
  },
  /* favicon.ico, icon.png and apple-icon.png in app/ are added automatically; manifest.ts adds the web app manifest */
  other: {
    "geo.region": "KE-30",
    "geo.placename": EVENT.city,
  },
};

export const viewport: Viewport = {
  themeColor: "#1A3A28",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${instrumentSerif.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}>
      <body>
        <StructuredData />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
