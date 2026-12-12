import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import ScrollDirector from "@/components/scroll-director";
import SmoothScroll from "@/components/smooth-scroll";
import Cursor from "@/components/cursor";
import { PageTransition } from "@/components/page-transition";
import "./globals.css";

// Absolute base for share-preview (Open Graph) image URLs. Set
// NEXT_PUBLIC_SITE_URL to pin a custom domain; on Vercel the production
// domain is used automatically, and localhost only in local dev.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Brandon Lim — Designer & Creative Developer",
  description:
    "Singapore-based UI/UX designer and frontend developer creating useful, expressive digital products.",
  openGraph: {
    title: "Brandon Lim — Designer & Creative Developer",
    description:
      "Product design, frontend engineering and visual experiments from Singapore.",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Brandon Lim — Designer and Creative Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandon Lim — Designer & Creative Developer",
    description:
      "Product design, frontend engineering and visual experiments from Singapore.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <SmoothScroll />
        <Cursor />
        <PageTransition>
          <ScrollDirector />
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
