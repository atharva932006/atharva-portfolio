import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

// Premium Google Fonts
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Atharva Rakesh Chaurasiya | Entrepreneur & E-Commerce Founder",
  description: "Official portfolio of Atharva Rakesh Chaurasiya. E-commerce business builder, startup founder, and logistics operations leader based in Panvel, Maharashtra, India.",
  keywords: [
    "Atharva Rakesh Chaurasiya",
    "Atharva Chaurasiya Panvel",
    "E-commerce Entrepreneur India",
    "Tourist Vehicle Operations Maharashtra",
    "Travel & Transport Operations",
    "Webbazar.shop Founder",
    "Startup Founder Portfolio",
    "CEO Portfolio Website",
  ],
  authors: [{ name: "Atharva Rakesh Chaurasiya" }],
  creator: "Atharva Rakesh Chaurasiya",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://atharvachaurasiya.com",
    title: "Atharva Rakesh Chaurasiya | Entrepreneur & Business Owner",
    description: "Building high-performance businesses, scaling travel & transport logistics, and delivering exceptional customer experiences.",
    siteName: "Atharva Rakesh Chaurasiya Portfolio",
    images: [
      {
        url: "/atharva.png",
        width: 1200,
        height: 1200,
        alt: "Atharva Rakesh Chaurasiya - Entrepreneur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atharva Rakesh Chaurasiya | Entrepreneur",
    description: "Building businesses, creating opportunities, and delivering exceptional customer experiences.",
    images: ["/atharva.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // CEO / Professional JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Atharva Rakesh Chaurasiya",
    "url": "https://atharvachaurasiya.com",
    "image": "https://atharvachaurasiya.com/atharva.png",
    "jobTitle": "Entrepreneur & E-commerce Founder",
    "knowsAbout": [
      "E-commerce Business Management",
      "Logistics & Operations Management",
      "Travel & Transport Operations",
      "Digital Marketing & Venture Growth"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Panvel",
      "addressRegion": "Maharashtra",
      "addressCountry": "India"
    },
    "email": "atharvachourasiya932006@gmail.com",
    "sameAs": [
      "https://webbazar.shop"
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased relative min-h-screen bg-obsidian-950 text-obsidian-50 selection:bg-gold-400 selection:text-obsidian-950" suppressHydrationWarning>
        {/* Subtle cinematic grain overlay */}
        <div className="noise-bg absolute inset-0 z-50 pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
