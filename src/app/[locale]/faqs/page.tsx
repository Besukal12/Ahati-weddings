import type {Metadata} from 'next';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from 'lucide-react';
import {PageHero} from '@/components/ui/PageHero';
import {Reveal} from '@/components/ui/Reveal';
import {FaqList} from '@/components/contact/FaqList';
import {createPageMetadata,SITE_URL} from '@/lib/seo';
import {getTranslations} from 'next-intl/server';
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'faqs'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/faqs',locale});}
export default async function FaqsPage({params}:Props){const {locale}=await params;const t=await getTranslations({locale,namespace:'faqs'});const entries=t.raw('items') as {category:string;question:string;answer:string}[];const faqs=entries.map(({category,question,answer})=>({c:category,q:question,a:answer}));const faqJsonLd={"@context":"https://schema.org","@type":"FAQPage","@id":`${SITE_URL}${locale==='am'?'/am':''}/faqs#faq`,mainEntity:entries.map(({question,answer})=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))};return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd).replace(/</g,'\\u003c')}}/><PageHero eyebrow={t('eyebrow')} bgWord={t('eyebrow')} line1={t('line1')} line2={t('line2')} text={t('heroText')}/><section className="bg-ivory py-16 sm:py-20"><div className="mx-auto w-[90%] max-w-[900px]"><FaqList faqs={faqs}/><Reveal className="mt-12"><div className="rounded-3xl bg-burgundy p-8 text-center"><p className="font-heading text-3xl uppercase text-ivory">{t('different')}</p><p className="mt-3 text-ivory/75">{t('differentText')}</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy">{t('contactAhati')} <ArrowRight size={18}/></Link></div></Reveal></div></section></main>;}
