import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { origin } from "@/lib/metadata";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/resume/",
    ...projects
      .filter((p) => !p.sample)
      .map((p) => "/projects/" + p.slug + "/"),
  ].map((path) => ({ url: origin + path }));
}
