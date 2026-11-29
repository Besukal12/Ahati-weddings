import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Asterisk, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Wedding Planning Packages | Ahati Weddings",
  description: "Choose full wedding planning or wedding-day coordination for your Ethiopian Orthodox wedding. Ahati helps organize budgets, vendors, timelines, rehearsals, and people.",
  path: "/services",
});

const PACKAGES = [
  { title: "Full Wedding Planning", subtitle: "Support from preparation through the celebration", text: "For couples and families who want Ahati to guide and coordinate the wedding planning journey.", items: ["Budget management", "Vendor management and coordination", "Wedding timeline and planning", "Family committee formation", "Protocol and participant coordination", "Rehearsal and wedding-day coordination", "Pre-wedding education"] },
  { title: "Wedding Day Coordination", subtitle: "Your plan, professionally coordinated", text: "For couples who have arranged the main details and need support bringing the schedule and people together on the day.", items: ["Review of the existing wedding plan", "Final timeline and run of show", "Vendor and participant coordination", "Rehearsal coordination, when agreed", "Wedding-day oversight", "On-site coordination"] },
];

export default function ServicesPage() {
  return <main>
    <PageHero eyebrow="Wedding Planning Packages" bgWord="Planning" line1="The right support" line2="for your wedding" text="Ahati offers two clear ways to support your Ethiopian Orthodox wedding: full planning or wedding-day coordination." />
    <section className="bg-ivory py-16 sm:py-20 lg:py-24"><div className="mx-auto w-[90%] max-w-[1400px]">
      <div className="mb-10 max-w-3xl"><div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold"><Asterisk size={20} /> Choose your package</div><h2 className="font-heading text-[clamp(2.75rem,9vw,5rem)] uppercase leading-[.92] text-burgundy">Planning that fits<br />where you are</h2><p className="mt-5 text-base leading-relaxed text-texts sm:text-lg">Every wedding is different. Start with the level of support you need, then confirm the exact scope with Ahati during your consultation.</p></div>
      <div className="grid gap-6 lg:grid-cols-2">{PACKAGES.map((p,i)=><article key={p.title} className={`rounded-3xl p-7 sm:p-10 ${i===0?"bg-burgundy text-ivory":"bg-white text-burgundy border border-burgundy/15"}`}><p className={`text-xs font-bold uppercase tracking-widest ${i===0?"text-gold-second":"text-gold"}`}>Package 0{i+1}</p><h3 className="mt-3 font-heading text-3xl uppercase sm:text-4xl">{p.title}</h3><p className={`mt-2 font-semibold ${i===0?"text-ivory/75":"text-burgundy/70"}`}>{p.subtitle}</p><p className={`mt-5 leading-relaxed ${i===0?"text-ivory/80":"text-texts"}`}>{p.text}</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{p.items.map(item=><li key={item} className="flex items-start gap-2 text-sm sm:text-base"><Check size={18} className={`mt-0.5 shrink-0 ${i===0?"text-gold-second":"text-gold"}`} />{item}</li>)}</ul><Link href={`/contact?service=${encodeURIComponent(p.title)}`} className={`mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold ${i===0?"bg-gold text-burgundy hover:bg-ivory":"bg-burgundy text-ivory hover:bg-burgundy/90"}`}>Ask about this package <ArrowRight size={18}/></Link></article>)}</div>
    </div></section>
    <section className="bg-burgundy py-16 sm:py-20"><div className="mx-auto w-[90%] max-w-[1200px]"><Reveal><p className="text-sm font-bold uppercase tracking-wider text-gold">Planning support</p><h2 className="mt-3 font-heading text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[.92] text-ivory">The work behind<br />a thoughtful celebration</h2><p className="mt-5 max-w-2xl leading-relaxed text-ivory/75">Depending on your package and agreed scope, Ahati can help with budgeting, suppliers, timelines, rehearsals, protocol, family committee organization, pre-wedding education, and coordination on the day.</p></Reveal><div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-gold-second p-6 sm:p-8"><div><h3 className="font-heading text-2xl uppercase text-burgundy">Vendor management is part of the plan</h3><p className="mt-2 max-w-xl text-burgundy/75">Ahati coordinates vendor services to support the wedding as a whole. The vendor directory is a supporting resource, not the main service.</p></div><Link href="/vendors" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-3 font-bold text-ivory">Vendor categories <ArrowRight size={18}/></Link></div></div></section>
  </main>;
}
