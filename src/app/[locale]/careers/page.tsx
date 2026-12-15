import type {Metadata} from 'next';
import {Link} from '@/i18n/navigation';
import {ArrowUpRight} from 'lucide-react';
import {PageHero} from '@/components/ui/PageHero';
import {Reveal} from '@/components/ui/Reveal';
import {createPageMetadata} from '@/lib/seo';
import {getTranslations} from 'next-intl/server';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params; const t=await getTranslations({locale,namespace:'careers'});
 return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/careers',locale,noIndex:true});
}
export default async function CareersPage(){
 const t=await getTranslations('careers');
 return <main><PageHero eyebrow={t('eyebrow')} bgWord={t("eyebrow")} line1={t('line1')} line2={t('line2')} text={t('heroText')}/><section className="bg-ivory py-16 sm:py-20"><div className="mx-auto w-[90%] max-w-[900px]"><Reveal><div className="rounded-3xl bg-burgundy p-8 sm:p-12"><p className="text-sm font-bold uppercase tracking-wider text-gold">{t('collaboration')}</p><h2 className="mt-3 font-heading text-3xl uppercase text-ivory sm:text-4xl">{t('start')}</h2><p className="mt-5 max-w-2xl leading-relaxed text-ivory/75">{t('text')}</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy">{t('contact')} <ArrowUpRight size={18}/></Link></div></Reveal></div></section></main>
}
