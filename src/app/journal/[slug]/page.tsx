import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalPost } from "@/components/journal/JournalPost";
import { POSTS } from "@/lib/posts";
import { createPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

type JournalPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: JournalPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Story Not Found | Ahati Weddings",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: `${post.title} | Ahati Weddings`,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function JournalPostPage({
  params,
}: JournalPostPageProps) {
  const { slug } = await params;
  const postIndex = POSTS.findIndex((item) => item.slug === slug);

  if (postIndex === -1) {
    notFound();
  }

  const post = POSTS[postIndex];
  const relatedPosts = POSTS.filter((item) => item.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    )
    .slice(0, 3);

  const articleUrl = `${SITE_URL}/journal/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    image: new URL(post.image, `${SITE_URL}/`).toString(),
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-logo.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/journal` },
      { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <JournalPost post={post} relatedPosts={relatedPosts} />
    </>
  );
}
