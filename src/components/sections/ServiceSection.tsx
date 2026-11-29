import Link from "next/link";
import { ArrowRight, Asterisk, Check } from "lucide-react";

const PACKAGES = [
  {
    name: "Full Wedding Planning",
    label: "From the first decisions to the celebration",
    description: "For couples and families who want Ahati to guide and manage the wedding planning journey as a whole.",
    includes: ["Budget planning and management", "Vendor selection and coordination", "Wedding timeline and planning", "Family committee organization", "Protocol and participant coordination", "Rehearsal and wedding-day coordination"],
  },
  {
    name: "Wedding Day Coordination",
    label: "You plan. Ahati coordinates.",
    description: "For couples who have planned their wedding and want a dedicated team to organize the schedule and oversee the day.",
    includes: ["Review of your existing plan", "Final wedding-day timeline", "Vendor and participant coordination", "Program and schedule oversight", "On-the-day coordination", "Calm support when plans change"],
  },
];

const SUPPORT = ["Budget management", "Vendor management", "Wedding timeline", "Rehearsal coordination", "Wedding-day coordination", "Protocol and participant planning", "Family committee formation", "Pre-wedding education"];

export default function ServicesSection() {
  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-[90%] max-w-[1400px]">
        <div className="mb-10 max-w-3xl">
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm"><Asterisk className="size-5" strokeWidth={3} /> Ahati's packages</div>
          <h2 className="font-heading text-[clamp(2.75rem,10vw,5.5rem)] uppercase leading-[0.92] text-burgundy">One wedding.<br /><span className="text-gold">The right support.</span></h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-texts sm:text-lg">Choose the level of planning support that fits where you are in your wedding journey.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {PACKAGES.map((pkg, index) => <article key={pkg.name} className={`rounded-3xl p-7 sm:p-9 ${index === 0 ? "bg-burgundy text-ivory" : "border border-burgundy/15 bg-white text-burgundy"}`}>
            <p className={`text-xs font-bold uppercase tracking-widest ${index === 0 ? "text-gold-second" : "text-gold"}`}>Package 0{index + 1}</p>
            <h3 className="mt-3 font-heading text-3xl uppercase leading-tight sm:text-4xl">{pkg.name}</h3>
            <p className={`mt-2 font-semibold ${index === 0 ? "text-ivory/80" : "text-burgundy/70"}`}>{pkg.label}</p>
            <p className={`mt-5 max-w-xl leading-relaxed ${index === 0 ? "text-ivory/80" : "text-texts"}`}>{pkg.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">{pkg.includes.map(item => <li key={item} className="flex items-start gap-2 text-sm leading-snug sm:text-base"><Check size={18} className={`mt-0.5 shrink-0 ${index === 0 ? "text-gold-second" : "text-gold"}`} />{item}</li>)}</ul>
            <Link href={`/contact?service=${encodeURIComponent(pkg.name)}`} className={`mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition-colors ${index === 0 ? "bg-gold text-burgundy hover:bg-ivory" : "bg-burgundy text-ivory hover:bg-burgundy/90"}`}>Discuss this package <ArrowRight size={18} /></Link>
          </article>)}
        </div>
        <div className="mt-14 border-t border-burgundy/15 pt-10">
          <h3 className="font-heading text-2xl uppercase text-burgundy sm:text-3xl">What planning can include</h3>
          <p className="mt-3 max-w-2xl text-texts">Depending on the package and your needs, Ahati can help organize these important parts of the wedding:</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{SUPPORT.map((item, i) => <li key={item} className="flex items-center gap-3 rounded-xl bg-white/70 p-4"><span className="font-heading text-xl text-gold">0{i + 1}</span><span className="font-semibold text-burgundy">{item}</span></li>)}</ul>
          <p className="mt-4 text-sm text-texts/80">Final package inclusions are confirmed with Ahati during your consultation.</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gold-second p-6 sm:p-8"><div><h3 className="font-heading text-2xl uppercase text-burgundy">Need a vendor as part of your plan?</h3><p className="mt-2 text-burgundy/75">Vendor coordination supports the planning service. It is not the whole Ahati experience.</p></div><Link href="/vendors" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-3 font-bold text-ivory">Meet vendor categories <ArrowRight size={18} /></Link></div>
      </div>
    </section>
  );
}
