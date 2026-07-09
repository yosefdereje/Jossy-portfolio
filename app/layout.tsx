// // app/layout.tsx
// import "./globals.css";
// import type { Metadata } from "next";
// import { Inter, Fira_Code } from "next/font/google";
// import { motion } from "framer-motion";
// import ClientLayout from "../components/ClientLayout";

// const inter = Inter({ 
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const firaCode = Fira_Code({ 
//   subsets: ["latin"],
//   variable: "--font-fira-code",
// });

// export const metadata: Metadata = {
//   title: "Jossy | Full Stack Developer",
//   description: "Professional portfolio of Jossy - Full Stack Developer specializing in Next.js, Node.js, and scalable system architecture",
//   keywords: "Full Stack Developer, Next.js, React, Node.js, TypeScript, Portfolio",
//   authors: [{ name: "Jossy" }],
//   openGraph: {
//     title: "Jossy | Full Stack Developer",
//     description: "Full Stack Developer specializing in scalable web systems and modern frontend engineering",
//     type: "website",
//     locale: "en_US",
//     images: [
//       {
//         url: "/og-image.png",
//         width: 1200,
//         height: 630,
//         alt: "Jossy - Full Stack Developer",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Jossy | Full Stack Developer",
//     description: "Full Stack Developer specializing in scalable web systems",
//     images: ["/og-image.png"],
//   },
//   robots: "index, follow",
//   viewport: "width=device-width, initial-scale=1",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className={`${inter.variable} ${firaCode.variable} scroll-smooth`}>
//       <head>
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
//       </head>
//       <body className="bg-black text-white antialiased">
//         <ClientLayout>
//           {children}
//         </ClientLayout>
//       </body>
//     </html>
//   );
// }

// app/layout.tsx

// app/layout.tsx
import "./globals.css";
import { Inter, Fira_Code } from "next/font/google";
import { metadata } from "./metadata"; // Import metadata from separate file
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: "--font-fira-code",
});

// Re-export metadata
export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-black text-white antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}