import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hashwanth Sutharapu | Software Engineer",
  description: "SDE building AI platform infrastructure — multi-agent systems, MCP servers, and cloud-native solutions. MS CS from ASU.",
  keywords: ["Software Engineer", "MCP", "Multi-Agent Systems", "Azure", "Python", "AI Infrastructure"],
  authors: [{ name: "Hashwanth Sutharapu" }],
  openGraph: {
    title: "Hashwanth Sutharapu | Software Engineer",
    description: "SDE building AI platform infrastructure — multi-agent systems, MCP servers, and cloud-native solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if('scrollRestoration' in history)history.scrollRestoration='manual';window.scrollTo(0,0);`,
          }}
        />
      </head>
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}

