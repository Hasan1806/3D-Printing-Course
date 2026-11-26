import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { workshopConfig } from "@/config/workshop";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = workshopConfig.brand.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${workshopConfig.brand.primary} | ${workshopConfig.brand.productName} · ${workshopConfig.brand.associatedBusiness}`,
    template: `%s | ${workshopConfig.brand.primary}`,
  },
  description:
    "Discover how 3D printing can help you turn ideas into physical products, explore D2C, B2B and service business models, and start building something of your own.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${workshopConfig.brand.primary} · ${workshopConfig.brand.associatedBusiness}`,
    title: `${workshopConfig.brand.primary} — ${workshopConfig.brand.productName}`,
    description:
      "Imagination → Creation → Product → Business. A founder-led workshop exploring 3D printing technology, machines, materials, and real business opportunities.",
    images: [
      {
        url: "/images/hero-printer.jpg",
        width: 1600,
        height: 900,
        alt: workshopConfig.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${workshopConfig.brand.primary} — ${workshopConfig.brand.productName}`,
    description:
      "Turn ideas into physical products and explore real 3D printing business opportunities.",
    images: ["/images/hero-printer.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
