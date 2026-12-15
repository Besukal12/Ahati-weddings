import type {Metadata} from "next";
import en from "@/messages/en.json";

export const SITE_URL = "https://ahati-weddings.vercel.app";
export const SITE_NAME = "Ahati Weddings";
export const SITE_TITLE=en.home.metaTitle;
export const SITE_DESCRIPTION=en.home.metaDescription;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  locale?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  image = "/icon-logo.png",
  type = "website",
  noIndex = false,
  locale = "en",
}: PageMetadataInput): Metadata {
  const localizedPath = locale === "am" ? `/am${path === "/" ? "" : path}` : path;
  const canonicalUrl = new URL(localizedPath, `${SITE_URL}/`).toString();
  const englishUrl = new URL(path, `${SITE_URL}/`).toString();
  const amharicUrl = new URL(`/am${path === "/" ? "" : path}`, `${SITE_URL}/`).toString();
  const imageUrl = new URL(image, `${SITE_URL}/`).toString();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl, languages: { en: englishUrl, am: amharicUrl, "x-default": englishUrl } },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      locale: locale === "am" ? "am_ET" : "en_US",
      alternateLocale: locale === "am" ? ["en_US"] : ["am_ET"],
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
