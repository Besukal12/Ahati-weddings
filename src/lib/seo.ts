import type { Metadata } from "next";

export const SITE_URL = "https://ahati-weddings.vercel.app";
export const SITE_NAME = "Ahati Weddings";
export const SITE_TITLE = "Ahati Weddings | Ethiopian Orthodox Wedding Planning";
export const SITE_DESCRIPTION =
  "Ahati Weddings offers full wedding planning and wedding-day coordination for Ethiopian Orthodox weddings, including support with budgets, vendors, timelines, rehearsals, and family coordination.";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  image = "/icon-logo.png",
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = new URL(path, `${SITE_URL}/`).toString();
  const imageUrl = new URL(image, `${SITE_URL}/`).toString();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      images: [{ url: imageUrl, alt: "Ahati Weddings" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
