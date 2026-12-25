import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { origin } from "@/lib/metadata";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import Passage from "@/components/Passage";
const title = profile.name + " — " + profile.role;
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: title, template: "%s — " + profile.name },
  description: profile.introduction,
  openGraph: {
    title,
    type: "website",
    description: profile.introduction,
    images: ["/scene/stack.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.introduction,
    images: ["/scene/stack.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: origin,
    sameAs: [profile.github, profile.linkedin],
    affiliation: { "@type": "CollegeOrUniversity", name: profile.college },
  };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <Passage />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
