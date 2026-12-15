import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "@/components/contact/FaqList";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Wedding Planning FAQs | Ahati Weddings",
  description:
    "Frequently asked questions about Ahati's wedding planning and coordination packages.",
  path: "/faqs",
});
const FAQS = [
  {
    c: "Packages",
    q: "What services does Ahati offer?",
    a: "Ahati offers Full Wedding Planning and Wedding Day Coordination. The exact scope and inclusions are confirmed with you during consultation.",
  },
  {
    c: "Packages",
    q: "What is the difference between the two packages?",
    a: "Full Wedding Planning supports the planning journey from preparation through the celebration. Wedding Day Coordination is for couples who have planned most details and need help coordinating the schedule and people on the day.",
  },
  {
    c: "Planning",
    q: "Can Ahati help manage our wedding budget?",
    a: "Budget management is one of the planning areas Ahati can discuss and organize as part of your agreed service.",
  },
  {
    c: "Planning",
    q: "Can Ahati coordinate vendors we already chose?",
    a: "You can discuss your existing suppliers with Ahati. Vendor coordination and the responsibilities included will be agreed before work begins.",
  },
  {
    c: "Traditions",
    q: "Do you coordinate Ethiopian Orthodox wedding traditions?",
    a: "Ahati plans with respect for the traditions important to each couple and family. Please confirm church-specific requirements and ceremony practices with your church or clergy.",
  },
  {
    c: "Getting started",
    q: "How do we get a quote?",
    a: "Contact Ahati with your wedding date, approximate guest count, and the package you are considering. The team can discuss your needs and the service scope.",
  },
];
export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faqs#faq`,
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="FAQs"
        bgWord="FAQs"
        line1="Before you"
        line2="begin planning"
        text="Clear answers about Ahati's planning and coordination services."
      />
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[900px]">
          <FaqList faqs={FAQS} />
          <Reveal className="mt-12">
            <div className="rounded-3xl bg-burgundy p-8 text-center">
              <p className="font-heading text-3xl uppercase text-ivory">
                Every wedding is different
              </p>
              <p className="mt-3 text-ivory/75">
                Talk with Ahati to confirm what your package will include.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy"
              >
                Contact Ahati <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
