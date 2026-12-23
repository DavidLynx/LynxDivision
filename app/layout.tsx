import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { brand, seo, siteUrl } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(process.env.LYNX_STATIC === "1" ? { robots: { index: false, follow: false } } : {}),
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.es.title,
    template: `%s | ${brand.name}`,
  },
  description: seo.es.description,
  icons: {
    icon: [
      {
        url: "/assets/logos/Lynx/favicon.ico",
        sizes: "any",
      },
      {
        url: "/assets/logos/Lynx/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/assets/logos/Lynx/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: "/assets/logos/Lynx/apple-touch-icon.png",
  },
  manifest: "/assets/logos/Lynx/site.webmanifest",
  openGraph: {
    title: seo.es.title,
    description: seo.es.description,
    siteName: brand.name,
    type: "website",
    images: [
      {
        url: "/assets/logos/Lynx/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Lynx Division",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.es.title,
    description: seo.es.description,
    images: ["/assets/logos/Lynx/android-chrome-512x512.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
