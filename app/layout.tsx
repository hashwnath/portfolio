import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hashwanth Sutharapu, Software Engineer, AI Agents and Infrastructure",
  description:
    "SDE at MAQ Software building AI agents and infrastructure. 500+ enterprise users, 49 PRs merged into 30+ OSS repos. MS CS from Arizona State University (3.93 GPA).",
  keywords: [
    "Software Engineer",
    "AI Agents",
    "MCP",
    "Multi-Agent Systems",
    "Azure",
    "Python",
    "AI Infrastructure",
  ],
  authors: [{ name: "Hashwanth Sutharapu" }],
  openGraph: {
    title: "Hashwanth Sutharapu, Software Engineer, AI Agents and Infrastructure",
    description:
      "SDE at MAQ Software building AI agents and infrastructure. 500+ enterprise users, 49 PRs merged into 30+ OSS repos.",
    type: "website",
    url: "https://hashwanth.com",
    images: [{ url: "https://hashwanth.com/headshot.jpg", width: 400, height: 400, alt: "Hashwanth Sutharapu" }],
  },
  twitter: {
    card: "summary",
    title: "Hashwanth Sutharapu, Software Engineer, AI Agents and Infrastructure",
    description: "SDE at MAQ Software building AI agents and infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://hashwanth.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hashwanth Sutharapu",
  url: "https://hashwanth.com",
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "MAQ Software",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Arizona State University" },
    { "@type": "CollegeOrUniversity", name: "NIT Jalandhar" },
  ],
  sameAs: [
    "https://github.com/hashwnath",
    "https://linkedin.com/in/sutharapuhashwanth",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#0a0a0a] text-[#ededed]">
        {children}
      </body>
    </html>
  );
}
