import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({ title: "Work with Ahati Weddings", description: "Contact Ahati Weddings about professional collaboration in wedding planning and coordination.", path: "/careers", noIndex: true });
export default function CareersPage(){return <main><PageHero eyebrow="Work with Ahati" bgWord="Careers" line1="Create meaningful" line2="celebrations" text="Interested in wedding planning, coordination, or creative collaboration? Introduce yourself to Ahati."/><section className="bg-ivory py-16 sm:py-20"><div className="mx-auto w-[90%] max-w-[900px]"><Reveal><div className="rounded-3xl bg-burgundy p-8 sm:p-12"><p className="text-sm font-bold uppercase tracking-wider text-gold">Professional collaboration</p><h2 className="mt-3 font-heading text-3xl uppercase text-ivory sm:text-4xl">Start a conversation</h2><p className="mt-5 max-w-2xl leading-relaxed text-ivory/75">Ahati is not publishing specific vacancies on this page. If you have relevant experience or would like to discuss a collaboration, contact the team with a short introduction and your area of work.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy">Contact Ahati <ArrowUpRight size={18}/></Link></div></Reveal></div></section></main>}
