import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

// 1. Enhanced Metadata for better ranking
export const metadata: Metadata = {
  title: {
    default: "Pranav Zinjad | Software Developer",
    template: "%s | Pranav Zinjad"
  },
  description: "Personal Portfolio of Pranav Zinjad, a Software Developer building Nexus and VD Patil EdTech platforms. Specializing in MERN stack and AI applications.",
  keywords: ["Pranav Zinjad", "Nexus Quiz App", "VD Patil", "Software Developer Pune", "MERN Stack Developer India"],
  authors: [{ name: "Pranav Zinjad" }],
  icons: {
    icon: [
      { url: '/favicon/favicon.jpg', type: 'image/svg+xml' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  creator: "Pranav Zinjad",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://pranavzinjad.in", // Replace with your actual domain
    title: "Pranav Zinjad | Software Developer",
    description: "Building scalable digital products like Nexus and VD Patil.",
    siteName: "Pranav Zinjad Portfolio",
  },
  alternates: {
    canonical: 'https://pranavzinjad.in',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 2. JSON-LD for Search Engines to link your brands
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Pranav Zinjad",
  "url": "https://pranavzinjad.in",
  "jobTitle": "Software Developer",
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "NBN Sinhgad Technical Institute Campus, Pune"
  },
  "knowsAbout": [
    "Computer Engineering",
    "Full-stack Development",
    "MERN Stack",
    "Nexus Quiz Application",
    "VD Patil EdTech Website",
    "Artificial Intelligence"
  ],
  "brand": [
    { "@type": "Brand", "name": "Nexus" },
    { "@type": "Brand", "name": "VD Patil" }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "addressCountry": "India"
  },
  "sameAs": [
    "https://github.com/panu-27",
    "https://www.linkedin.com/in/pranav-zinjad27"
  ]
};

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${poppins.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}