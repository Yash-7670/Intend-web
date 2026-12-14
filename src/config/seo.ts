import type { Metadata } from "next";

export const SITE_NAME = "IntendIndiaExperiences";

function getSiteUrl(): URL | undefined {
  const configuredUrl = process.env.SITE_URL?.trim();
  if (!configuredUrl) return undefined;

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error("SITE_URL must be a valid absolute URL.");
  }

  if (
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    (process.env.NODE_ENV === "production" && url.protocol !== "https:") ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an origin without credentials, path, query, or fragment; production must use HTTPS.",
    );
  }

  return url;
}

export const siteUrl = getSiteUrl();

export const publicSitePaths = [
  "/",
  "/corporate",
  "/corporate/inquiry",
  "/celebrations",
  "/celebrations/inquiry",
] as const;

type PageMetadataInput = {
  path: (typeof publicSitePaths)[number];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function createPageMetadata({
  path,
  title,
  description,
  image,
  imageAlt,
}: PageMetadataInput): Metadata {
  const canonicalUrl = siteUrl ? new URL(path, siteUrl).toString() : path;
  const imageUrl = siteUrl ? new URL(image, siteUrl).toString() : undefined;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: SITE_NAME,
      ...(siteUrl ? { url: canonicalUrl } : {}),
      ...(imageUrl ? { images: [{ url: imageUrl, alt: imageAlt }] } : {}),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
