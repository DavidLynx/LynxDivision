import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://lynxvisualdivision.com"),
  title: {
    default:
      "Lynx Visual Division — Sitios web premium, identidad visual y productos digitales asistidos con IA",
    template: "%s | Lynx Visual Division",
  },
  description:
    "Estudio bilingue de diseño visual y desarrollo web asistido con IA, especializado en sitios web premium, identidad visual, landing pages, catalogos y productos digitales para marcas en crecimiento.",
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
    title:
      "Lynx Visual Division — Sitios web premium, identidad visual y productos digitales asistidos con IA",
    description:
      "Estudio bilingue de diseño visual y desarrollo web asistido con IA para marcas en crecimiento.",
    siteName: "Lynx Visual Division",
    type: "website",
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
