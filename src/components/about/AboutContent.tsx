import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";
import {
  ArrowRight,
  Asterisk,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  Users,
} from "lucide-react";

export function AboutContent() {
  const t=useTranslations("about");
  const planning=t.raw("planningItems") as {title:string;text:string}[];
  return (
    <>
      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-[90%] max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm">
              <Asterisk className="size-5" strokeWidth={3} /> {t("purpose")}
            </div>
            <h2 className="font-heading text-[clamp(2.75rem,10vw,5.5rem)] uppercase leading-[0.92] text-burgundy">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-texts sm:text-lg">
              {t("p1")}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-texts sm:text-lg">
              {t("p2")}
            </p>
            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-2 font-bold text-burgundy hover:text-gold"
            >
              {t("explore")}{" "}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1.5"
              />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl bg-burgundy">
            <Image
              src="/ahati_hero_image.png"
              alt={t("imageAlt")}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent"
            />
            <p className="absolute bottom-5 left-5 right-5 font-heading text-2xl uppercase leading-tight text-white sm:text-3xl">
{t("imageCaption")}
            </p>
          </div>
        </div>
      </section>
      <section className="bg-burgundy py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">
              {t("support")}
            </p>
            <h2 className="font-heading text-[clamp(2.5rem,8vw,5rem)] uppercase leading-[0.92] text-ivory">
              {t("details")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/80 sm:text-lg">
              {t("supportText")}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {planning.map(({title,text}, i) => { const Icon=[ClipboardList,HeartHandshake,CalendarCheck,Users][i]; return (
              <li
                key={title}
                className="rounded-2xl border border-gold/25 bg-white/[0.04] p-6"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-full ${i % 2 ? "bg-gold" : "bg-gold-second"} text-burgundy`}
                >
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 font-heading text-xl uppercase text-ivory">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">
                  {text}
                </p>
              </li>
            );})}
          </ul>
        </div>
      </section>
    </>
  );
}
