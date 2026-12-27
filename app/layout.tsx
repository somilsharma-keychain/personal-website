import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://somil-sharma.com"),
  title: "Somil Sharma | Product Engineer | React, Next.js, Java, Spring Boot",
  description:
    "Somil Sharma is a full-stack product engineer in Gurugram, India building 0→1 web products with React, Next.js, TypeScript, Java, and Spring Boot. CRM, payments, and web performance work for US-based product teams.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Somil Sharma",
    "Product Engineer",
    "Full-Stack Engineer",
    "Full-Stack Developer",
    "Software Engineer",
    "Software Developer",
    "React Developer",
    "Next.js",
    "React",
    "TypeScript",
    "HTML",
    "CSS",
    "Web Performance",
    "Core Web Vitals",
    "Technical SEO",
    "NestJS",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Full-Stack Engineer Gurugram",
    "Software Engineer Gurugram",
    "Product Engineer Gurugram",
    "Full-Stack Engineer for hire",
    "React and Spring Boot engineer",
    "Java Spring Boot developer",
    "TypeScript developer",
    "Portfolio",
  ],
  applicationName: "Somil Sharma Portfolio",
  creator: "Somil Sharma",
  authors: [{ name: "Somil Sharma" }],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    url: "/",
    title:
      "Somil Sharma | Product Engineer | React, Next.js, Java, Spring Boot",
    description:
      "Full-stack product engineer building fast, polished web products with React, Next.js, TypeScript, Java, and Spring Boot.",
    type: "website",
    locale: "en_IN",
    siteName: "Somil Sharma Portfolio",
    images: [
      {
        url: "/seo/somil-sharma-social.jpg",
        width: 1200,
        height: 1235,
        alt: "Somil Sharma, product engineer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title:
      "Somil Sharma | Product Engineer | React, Next.js, Java, Spring Boot",
    description:
      "Full-stack product engineer building fast, polished web products with React, Next.js, TypeScript, Java, and Spring Boot.",
    images: [
      {
        url: "/seo/somil-sharma-social.jpg",
        alt: "Somil Sharma, product engineer",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
