import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // /resume is left out because it only redirects to /experience.
  const paths = ["", "/about", "/experience", "/projects", ...projects.map(({ slug }) => `/projects/${slug}`), "/contact"];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
