import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Accordia — Elegant Accordion Landing Page",
  description: "A sleek, accessible accordion landing page built with Next.js and Tailwind.",
  openGraph: {
    title: "Accordia — Elegant Accordion Landing Page",
    description: "A sleek, accessible accordion landing page built with Next.js and Tailwind.",
    url: "https://agentic-6716f4ad.vercel.app",
    siteName: "Accordia",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accordia — Elegant Accordion Landing Page",
    description: "A sleek, accessible accordion landing page built with Next.js and Tailwind.",
    images: ["/og.png"],
  },
  metadataBase: new URL("https://agentic-6716f4ad.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
