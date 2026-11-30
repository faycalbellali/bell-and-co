import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Création d’applications mobiles & logiciels au Maroc`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Applications mobiles, logiciels & IT`,
    description: site.description,
    images: [
      {
        url: imagesPath(site.url),
        width: 1200,
        height: 630,
        alt: "Bell & Co — agence digitale Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Applications mobiles & logiciels`,
    description: site.description,
    images: [imagesPath(site.url)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "Zi3om3Q1TmdRVV3miNkazSWQKjyS6Z4AMvqjcM-8nTQ",
  },
  category: "technology",
};

function imagesPath(base: string) {
  return `${base}/images/bell-hero.jpg`;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-night text-ink">
        <JsonLd />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
