import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Redirect-only paths (/resume, /contact, /projects/<slug>) are left out.
  const paths = ["", "/about", "/experience", "/projects"];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
