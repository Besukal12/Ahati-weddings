import type { Metadata } from "next";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Asterisk, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/services";
import {createPageMetadata,SITE_NAME,SITE_URL} from "@/lib/seo";
import {getTranslations} from "next-intl/server";

type Params={params:Promise<{locale:string;slug:string}>};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const {slug,locale}=await params;
  const t=await getTranslations({locale,namespace:"services"});
  const list=t.raw("items") as {slug:string;label:string;description:string}[];
  const s=list.find((x)=>x.slug===slug);
  return s
    ? createPageMetadata({title:t("serviceMetaTitle",{label:s.label}),description:s.description,path:`/services/${s.slug}`,locale})
    : {
        title:t("notFoundMetaTitle"),
        robots: { index: false, follow: true },
      };
}

export default async function ServicePage({params}:Params){
  const {slug,locale}=await params;
  const t=await getTranslations({locale,namespace:"services"});
  const contactT=await getTranslations({locale,namespace:"contact"});
  const otherPackage=(contactT.raw("packages") as string[])[3];
  const localized=t.raw("items") as {slug:string;label:string;tagline:string;description:string;includes:string[]}[];
  const idx=localized.findIndex((x)=>x.slug===slug);
  if(idx<0)notFound();
  const s={...localized[idx],image:SERVICES.find((x)=>x.slug===slug)!.image};
  const prev={...localized[(idx-1+localized.length)%localized.length],image:SERVICES.find((x)=>x.slug===localized[(idx-1+localized.length)%localized.length].slug)!.image};
  const next={...localized[(idx+1)%localized.length],image:SERVICES.find((x)=>x.slug===localized[(idx+1)%localized.length].slug)!.image};
  const serviceUrl = `${SITE_URL}${locale === "am" ? "/am" : ""}/services/${s.slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: s.label,
    description: s.description,
    url: serviceUrl,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    areaServed: {
      "@type": "City",
      name:t("cityName"),
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name:t("homeCrumb"), item: locale === "am" ? `${SITE_URL}/am` : SITE_URL },
      { "@type": "ListItem", position: 2, name:t("servicesCrumb"), item: `${SITE_URL}${locale === "am" ? "/am" : ""}/services` },
      { "@type": "ListItem", position: 3, name: s.label, item: serviceUrl },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero eyebrow={t("detailEyebrow")} bgWord={s.label} line1={s.label} line2={t("detailBy")} text={s.tagline}/>

      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-[90%] max-w-[1400px] items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:sticky lg:top-8">
            <div className="relative">
              <div aria-hidden className="absolute -bottom-4 -right-4 size-full rounded-3xl border-2 border-gold" />
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-burgundy shadow-lg">
                <Image src={s.image} alt={t("detailImageAlt",{label:s.label})} fill priority sizes="(max-width:1024px) 90vw,45vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="absolute -left-3 -top-3 flex size-24 items-center justify-center rounded-full bg-gold text-center font-heading text-sm uppercase leading-tight text-burgundy animate-floaty sm:-left-6 sm:-top-6 sm:size-28">
                Ahati<br />{t("quality")}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm md:text-base">
              <Asterisk className="size-5 md:size-6" strokeWidth={3} /><span>{t("whatIncluded")}</span>
            </div>
            <h2 className="font-heading text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[0.92] text-burgundy">{s.label}</h2>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-texts sm:text-lg">{s.description}</p>
            <ul className="mt-8 grid gap-3">
              {s.includes.map((i, n) => (
                <li key={i} className="group flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-all duration-300 hover:translate-x-2 hover:shadow-md">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-burgundy text-gold transition-colors group-hover:bg-gold group-hover:text-burgundy">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <span className="font-semibold text-burgundy">{i}</span>
                  <span className="ml-auto font-heading text-xl text-burgundy/20">0{n + 1}</span>
                </li>
              ))}
            </ul>
            <Link href={`/contact?service=${encodeURIComponent(otherPackage)}`} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3.5 font-bold text-ivory transition-all hover:bg-gold hover:text-burgundy hover:shadow-lg">
              {t("discussArea")}
              <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Prev / next */}
      <section className="bg-ivory pb-16 sm:pb-20">
        <div className="mx-auto grid w-[90%] max-w-[1400px] gap-4 sm:grid-cols-2">
          {[{s:prev,dir:t("previous")},{s:next,dir:t("next")}].map(({s:o,dir})=>(
            <Link key={dir} href={`/services/${o.slug}`} className={`group relative isolate flex items-center justify-between overflow-hidden rounded-2xl bg-burgundy p-6 text-ivory sm:p-8 ${(dir === t("next")) ? "flex-row-reverse text-right" : ""}`}>
              <Image src={o.image} alt="" fill sizes="50vw" className="-z-10 object-cover opacity-25 transition-all duration-500 group-hover:scale-110 group-hover:opacity-40" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold">{dir}</p>
                <p className="font-heading text-3xl uppercase sm:text-4xl">{o.label}</p>
              </div>
              {(dir === t("next")) ? (
                <ArrowRight className="text-gold transition-transform duration-300 group-hover:translate-x-2" size={28} />
              ) : (
                <ArrowLeft className="text-gold transition-transform duration-300 group-hover:-translate-x-2" size={28} />
              )}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
