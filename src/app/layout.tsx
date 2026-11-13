import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { PageLoader } from "@/components/PageLoader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Production Interior | CP Interior",
  description:
    "Official CP INTERIOR business portfolio. Creative setups, exhibition stalls, custom furniture, mall activations, wood & iron works, precision CNC cutting, and sticker printing.",
  keywords: [
    "CP Interior",
    "Creative Production Interior",
    "Exhibition Stalls",
    "Custom Furniture",
    "Mall Activations",
    "CNC Cutting",
    "Wood and Iron Works",
    "Sticker and Printing",
    "Lahore Interior",
  ],
  authors: [{ name: "Creative Production Interior" }],
icons: {
  icon: [
    { url: "/assets/fav.png", sizes: "32x32", type: "image/png" },
    { url: "/assets/fav.png", sizes: "48x48", type: "image/png" },
  ],
  apple: "/assets/fav.png",
},
  openGraph: {
    title: "Creative Production Interior | CP Interior",
    description:
      "From Concepts to Impactful Spaces — We design, build and deliver creative setups, custom furniture, expo stalls, and branded visual experiences.",
    url: "https://cp-interior.vercel.app",
    siteName: "CP Interior",
    images: [
      {
        url: "https://images.unsplash.com/photo-1711390811443-ae5a33144f7d?auto=format&fit=crop&w=1600&q=86",
        width: 1600,
        height: 900,
        alt: "CP Interior Exhibition Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Production Interior | CP Interior",
    description:
      "From Concepts to Impactful Spaces — We design, build and deliver creative setups, custom furniture, expo stalls, and branded visual experiences.",
    images: [
      "https://images.unsplash.com/photo-1711390811443-ae5a33144f7d?auto=format&fit=crop&w=1600&q=86",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#17284f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className={manrope.className}>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
