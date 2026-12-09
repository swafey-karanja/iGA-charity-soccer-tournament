import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Barlow, Barlow_Condensed, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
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
  title: "iGA Charity Soccer Tournament 2027",
  description:
    "A day of seven-a-side charity football in Nairobi on Thursday 6 May 2027, raising funds for water, education and health projects.",
  openGraph: {
    title: "iGA Charity Soccer Tournament 2027",
    description: "Charity football in Nairobi, Thursday 6 May 2027.",
    images: ["/img/p1.jpg"],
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
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
