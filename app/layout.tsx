import "./globals.css";

import type { Metadata } from "next";
import { Person, WithContext } from "schema-dts";

const title = "Lucas Grasso Ramos · ML, Full-stack & Blockchain";
const description =
  "Data and Computer Science student at the University of Buenos Aires, working on machine learning and math, with experience in full-stack and blockchain development.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://lucasgrasso.com.ar/",
  },
  openGraph: {
    title,
    description,
    url: "https://lucasgrasso.com.ar/",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "https://lucasgrasso.com.ar/og-favicon.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Lucas Grasso Ramos, mountain logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: "https://lucasgrasso.com.ar/og-favicon.png",
        alt: "Lucas Grasso Ramos, mountain logo",
      },
    ],
  },
  keywords: "Lucas Grasso, Lucas Grasso Ramos, Portfolio, CV, Machine Learning, Neural ODEs, Julia, JAX, Full-stack developer, Blockchain developer",
  icons: [
    {
      rel: "icon",
      href: "/favicon.ico",
      url: "https://lucasgrasso.com.ar/favicon.ico",
    },
    {
      rel: "apple-touch-icon",
      href: "/favicon.ico",
      url: "https://lucasgrasso.com.ar/favicon.ico",
    },
  ],
};

const jsonLd: WithContext<Person> = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lucas Grasso Ramos",
  jobTitle: "Full-stack & Blockchain Developer",
  description: "Data and Computer Science student interested in math, ML, AI and blockchain.",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Buenos Aires",
  },
  knowsAbout: ["Machine Learning", "Neural ODEs", "Probability", "Mathematics", "Blockchain", "Solidity"],
  sameAs: [
    "https://www.linkedin.com/in/lucas-grasso-ramos/",
    "https://github.com/LucasGrasso"
  ],
  url: "https://lucasgrasso.com.ar"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
