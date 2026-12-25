import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000")).replace(/\/+$/, "");

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/projects/ar-eliza.webp",
): Metadata {
  const socialTitle = path === "/" ? title : title + " — " + profile.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      url: path,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
