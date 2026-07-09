// app/metadata.ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jossy | Full Stack Developer",
  description: "Professional portfolio of Jossy - Full Stack Developer specializing in Next.js, Node.js, and scalable system architecture",
  keywords: "Full Stack Developer, Next.js, React, Node.js, TypeScript, Portfolio",
  authors: [{ name: "Jossy" }],
  openGraph: {
    title: "Jossy | Full Stack Developer",
    description: "Full Stack Developer specializing in scalable web systems and modern frontend engineering",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jossy - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jossy | Full Stack Developer",
    description: "Full Stack Developer specializing in scalable web systems",
    images: ["/og-image.png"],
  },
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
};