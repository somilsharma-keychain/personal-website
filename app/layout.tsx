import type { Metadata, Viewport } from "next";

import "./globals.css";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  metadataBase: new URL("https://somil-sharma.com"),
  title: "Somil Sharma | Frontend Engineer | React, Next.js, TypeScript",
  description:
    "Somil Sharma is a frontend engineer in Dehradun, India building 0→1 web products with React, Next.js, and TypeScript. CRM, payments, and web performance work for US-based product teams.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Somil Sharma",
    "Frontend Engineer",
    "Frontend Developer",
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
    "Frontend Engineer Dehradun",
    "Frontend Engineer for hire",
    "React frontend engineer",
    "Next.js frontend engineer",
    "TypeScript frontend developer",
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
    title: "Somil Sharma | Frontend Engineer | React, Next.js, TypeScript",
    description:
      "Frontend engineer building fast, polished web products with React, Next.js, TypeScript, HTML, and CSS.",
    type: "website",
    locale: "en_IN",
    siteName: "Somil Sharma Portfolio",
    images: [
      {
        url: "/seo/somil-sharma-social.jpg",
        width: 1200,
        height: 1235,
        alt: "Somil Sharma, frontend engineer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Somil Sharma | Frontend Engineer | React, Next.js, TypeScript",
    description:
      "Frontend engineer building fast, polished web products with React, Next.js, TypeScript, HTML, and CSS.",
    images: [
      {
        url: "/seo/somil-sharma-social.jpg",
        alt: "Somil Sharma, frontend engineer",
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
      <body>{children}</body>
    </html>
  );
}
