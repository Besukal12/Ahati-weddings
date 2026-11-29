import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Ahati Weddings | Ethiopian Orthodox Wedding Planning",
  description:
    "Contact Ahati Weddings to discuss full wedding planning or wedding-day coordination for your Ethiopian Orthodox wedding.",
  path: "/contact",
});

type ContactPageProps = {
  searchParams: Promise<{ service?: string; vendor?: string }>;
};

async function ContactRequestForm({ searchParams }: ContactPageProps) {
  const { service, vendor } = await searchParams;
  return <ContactForm defaultService={service} vendor={vendor} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <main>
      <PageHero eyebrow="Contact Ahati" bgWord="Contact" line1="Start with" line2="a conversation" text="Share a little about your wedding and the kind of planning support you need." />
      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-[90%] max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <h2 className="font-heading text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[0.92] text-burgundy">Tell us about <span className="text-gold">your wedding</span></h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-texts sm:text-lg">Choose the package you are considering, share your date and guest estimate, and describe the support you need. Ahati can confirm availability, details, and next steps with you.</p>
          </Reveal>
          <Reveal delay={150}>
            <Suspense fallback={<ContactForm />}>
              <ContactRequestForm searchParams={searchParams} />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
