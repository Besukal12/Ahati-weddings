import type { MetadataRoute } from "next";
import en from "@/messages/en.json";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = [
    "/",
    "/services",
    ...(en.services.items as {slug:string}[]).map((service) => `/services/${service.slug}`),
    "/vendors",
    "/about",
    "/gallery",
    "/faqs",
    "/contact",
    "/journal",
    ...(en.journal.posts as {slug:string}[]).map((post) => `/journal/${post.slug}`),
  ];

  return publicPaths.flatMap((path) => {
    const enUrl=new URL(path,SITE_URL).toString();
    const amPath=`/am${path === "/" ? "" : path}`;
    const amUrl=new URL(amPath,SITE_URL).toString();
    return [
      {url:enUrl,alternates:{languages:{en:enUrl,am:amUrl}}},
      {url:amUrl,alternates:{languages:{en:enUrl,am:amUrl}}}
    ];
  });
}
