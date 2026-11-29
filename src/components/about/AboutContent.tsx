import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Asterisk, CalendarCheck, ClipboardList, HeartHandshake, Users } from "lucide-react";

const PLANNING = [
  { title: "Budget management", text: "Build a wedding budget around your priorities and keep spending decisions organized.", Icon: ClipboardList },
  { title: "Vendor management", text: "Coordinate the suppliers, services, and details needed for your celebration.", Icon: HeartHandshake },
  { title: "Timeline & rehearsal", text: "Bring the schedule, preparation, and rehearsal into a clear plan.", Icon: CalendarCheck },
  { title: "People & protocol", text: "Help organize family committees and clarify roles for the wedding participants.", Icon: Users },
];

export function AboutContent() {
  return (
    <>
      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-[90%] max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm"><Asterisk className="size-5" strokeWidth={3} /> Our purpose</div>
            <h2 className="font-heading text-[clamp(2.75rem,10vw,5.5rem)] uppercase leading-[0.92] text-burgundy">More than a wedding day.</h2>
            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-texts sm:text-lg">Ahati Weddings helps couples and families plan and coordinate Ethiopian Orthodox weddings. From early preparation to the wedding-day schedule, we bring the moving parts into one thoughtful plan.</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-texts sm:text-lg">We understand that a wedding involves two families, many people, meaningful traditions, and many decisions. Our role is to help make those decisions organized and the celebration feel considered.</p>
            <Link href="/services" className="group mt-6 inline-flex items-center gap-2 font-bold text-burgundy hover:text-gold">Explore our packages <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" /></Link>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl bg-burgundy">
            <Image src="/ahati_hero_image.png" alt="Couple celebrating their wedding" fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-heading text-2xl uppercase leading-tight text-white sm:text-3xl">Thoughtful planning.<br />Calm coordination.</p>
          </div>
        </div>
      </section>
      <section className="bg-burgundy py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="mb-10 max-w-3xl"><p className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">How Ahati supports you</p><h2 className="font-heading text-[clamp(2.5rem,8vw,5rem)] uppercase leading-[0.92] text-ivory">The details behind a well-planned wedding</h2><p className="mt-5 text-base leading-relaxed text-ivory/80 sm:text-lg">Our planning work connects the practical details with the people and traditions that matter to you.</p></div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANNING.map(({ title, text, Icon }, i) => <li key={title} className="rounded-2xl border border-gold/25 bg-white/[0.04] p-6"><span className={`flex size-12 items-center justify-center rounded-full ${i % 2 ? "bg-gold" : "bg-gold-second"} text-burgundy`}><Icon size={23} /></span><h3 className="mt-5 font-heading text-xl uppercase text-ivory">{title}</h3><p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">{text}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="bg-ivory py-16 sm:py-20"><div className="mx-auto flex w-[90%] max-w-[1100px] flex-col items-start justify-between gap-6 rounded-3xl bg-gold-second p-8 sm:flex-row sm:items-center sm:p-10"><div><p className="text-sm font-bold uppercase tracking-wider text-burgundy/70">Start with a conversation</p><h2 className="mt-2 font-heading text-3xl uppercase text-burgundy sm:text-4xl">Your wedding. Your priorities.</h2><p className="mt-3 max-w-xl text-burgundy/80">Tell us what you are planning, and we can discuss which level of support is right for you.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-bold text-ivory hover:bg-burgundy/90">Contact Ahati <ArrowRight size={18} /></Link></div></section>
    </>
  );
}
