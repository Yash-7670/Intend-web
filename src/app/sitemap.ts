import type { MetadataRoute } from "next";
import { publicSitePaths, siteUrl } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return publicSitePaths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
