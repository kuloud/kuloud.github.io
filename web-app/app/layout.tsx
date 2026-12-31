import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import { language, profile, site } from "@/content/portfolio";
import { structuredData } from "@/lib/agent";
import "./globals.css";

export const metadata: Metadata = {
  title: profile.name + " · " + profile.roles.join(" / "),
  description: profile.summary,
  alternates: {
    canonical: site,
    types: {
      "text/plain": [
        { url: site + "llms.txt", title: "AI Agent index" },
        { url: site + "llms-full.txt", title: "Portfolio Markdown" },
      ],
      "application/json": [
        { url: site + "profile.json", title: "Profile" },
        { url: site + "projects.json", title: "Selected projects" },
      ],
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={language}>
      <head>
        <link
          rel="service-desc"
          href={site + "openapi.json"}
          type="application/json"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
