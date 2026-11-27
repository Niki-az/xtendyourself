import type { Metadata } from "next";
import { Numans, Palanquin } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CITY, siteInfo } from "@/lib/nav";

const numans = Numans({
  variable: "--font-numans",
  subsets: ["latin"],
  weight: "400",
});

const palanquin = Palanquin({
  variable: "--font-palanquin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://xtendyourself.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "xTend Yourself Hair Salon Phoenix AZ | Hair Extensions for Every Budget",
  description:
    "xTend Yourself Hair Salon. Hair extension services. Hair color services. Hair cut services. Private salon. LGBTQ friendly salon.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "xTend Yourself Hair Salon Phoenix AZ | Hair Extensions for Every Budget",
    description:
      "xTend Yourself Hair Salon. Hair extension services. Hair color services. Hair cut services. Private salon. LGBTQ friendly salon.",
    url: "/",
    siteName: "xTend Yourself Hair Salon",
    images: ["/images/AVCalla-Lisa-4.jpg"],
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "xTend Yourself Hair Salon",
  telephone: siteInfo.phone,
  areaServed: `${CITY}, AZ`,
  address: {
    "@type": "PostalAddress",
    addressLocality: CITY,
    addressRegion: "AZ",
    addressCountry: "US",
  },
  sameAs: [siteInfo.facebook, siteInfo.instagram],
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${numans.variable} ${palanquin.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
