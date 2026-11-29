import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Asterisk, Music2, Flower2, Sparkles, Shirt } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Vendor Coordination | Ahati Weddings", description: "Learn how Ahati coordinates wedding vendors as part of full wedding planning and wedding-day coordination.", path: "/vendors" });
const AREAS = [
  { title: "Music & entertainment", detail: "Music, DJs, and entertainment arranged around your program." , Icon: Music2 },
  { title: "Floral & decor", detail: "Decor and styling coordinated with your wedding vision.", Icon: Flower2 },
  { title: "Beauty services", detail: "Makeup and beauty support for the wedding party.", Icon: Sparkles },
  { title: "Bridal styling", detail: "Bridal attire and styling support for your celebration.", Icon: Shirt },
];
export default function VendorsPage() {
 return <main><PageHero eyebrow="Vendor Coordination" bgWord="Vendors" line1="The right people" line2="in one plan" text="Ahati helps coordinate wedding suppliers as one part of a carefully organized celebration."/><section className="bg-ivory py-16 sm:py-20"><div className="mx-auto w-[90%] max-w-[1200px]"><div className="mb-10 max-w-3xl"><p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold"><Asterisk size={20}/>How vendor coordination works</p><h2 className="font-heading text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[.92] text-burgundy">Suppliers coordinated<br/>around your wedding</h2><p className="mt-5 leading-relaxed text-texts">Vendor needs depend on your ceremony, guest count, priorities, and budget. Ahati can help discuss suitable supplier categories and coordinate them within your agreed planning package.</p></div><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{AREAS.map(({title,detail,Icon},i)=><li key={title}><Reveal delay={i*80} className="h-full"><article className="h-full rounded-2xl bg-white p-6 shadow-sm"><span className="flex size-12 items-center justify-center rounded-full bg-gold-second text-burgundy"><Icon size={23}/></span><h3 className="mt-5 font-heading text-xl uppercase text-burgundy">{title}</h3><p className="mt-3 text-sm leading-relaxed text-texts">{detail}</p></article></Reveal></li>)}</ul><div className="mt-10 rounded-3xl bg-burgundy p-7 sm:p-9"><h3 className="font-heading text-2xl uppercase text-ivory sm:text-3xl">Looking for vendor recommendations?</h3><p className="mt-3 max-w-2xl text-ivory/75">Contact Ahati with your wedding date and requirements. A current vendor shortlist can be discussed directly; this page does not publish unverified vendor profiles.</p><Link href="/contact?service=Vendor%20coordination" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy">Discuss your vendors <ArrowRight size={18}/></Link></div></div></section></main>;
}
