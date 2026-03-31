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
  description: "Pranav Zinjad is a Computer Engineering student at NBN Sinhgad, Pune. A passionate software developer specializing in MERN stack, Next.js, and AI/ML .",
  keywords: [
    "Pranav Zinjad",
    "NBN Sinhgad Technical Institute Campus Pune",
    "Sinhgad College of Engineering nbnsinhgad",
    "Software Developer in Pune",
    "Computer Engineering Student Pune",
    "Best Website Development Agency Pune",
    "ArcheArc Software Solutions",
    "MERN Stack Developer India",
    "Next.js Developer Pune",
    "Nexus Quiz App",
    "VD Patil EdTech"
  ],
  authors: [{ name: "Pranav Zinjad" }],
  icons: {
    icon: [
      { url: '/favicon/favicon.jpg', type: 'image/jpeg' },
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
    url: "https://pranavzinjad.in",
    title: "Pranav Zinjad | Software Developer",
    description: "Building scalable digital products at NBN Sinhgad, Pune. Expert in MERN, Next.js, and AI applications.",
    siteName: "Pranav Zinjad",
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
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://pranavzinjad.in/#website",
        "name": "Pranav Zinjad",
        "url": "https://pranavzinjad.in"
      },
      {
        "@type": "Person",
        "@id": "https://pranavzinjad.in/#person",
        "name": "Pranav Zinjad",
        "url": "https://pranavzinjad.in",
        "jobTitle": "Computer Engineering Student",
        "worksFor": {
          "@type": "Organization",
          "name": "ArcheArc"
        },
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "NBN Sinhgad Technical Institute Campus, Pune",
          "sameAs": "http://www.nbnstic.edu.in/"
        },
        "knowsAbout": [
          "Computer Engineering",
          "Full-stack Development",
          "MERN Stack",
          "Next.js Development",
          "Nexus Quiz Application",
          "VD Patil EdTech Website",
          "Artificial Intelligence",
          "Web Agency Services"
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
      },
      {
        "@type": "Organization",
        "@id": "https://pranavzinjad.in/#organization",
        "name": "Pranav Zinjad",
        "url": "https://pranavzinjad.in",
        "description": "Premium software development agency specializing in scalable digital products."
      }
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