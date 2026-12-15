import type {Metadata} from 'next';
import {Suspense} from 'react';
import {PageHero} from '@/components/ui/PageHero';
import {Reveal} from '@/components/ui/Reveal';
import {ContactForm} from '@/components/contact/ContactForm';
import {createPageMetadata} from '@/lib/seo';
import {getTranslations} from 'next-intl/server';

type ContactPageProps={searchParams:Promise<{service?:string;vendor?:string}>;params:Promise<{locale:string}>};
async function ContactRequestForm({searchParams}:{searchParams:ContactPageProps['searchParams']}){const {service,vendor}=await searchParams;return <ContactForm defaultService={service} vendor={vendor}/>;}
export async function generateMetadata({params}:ContactPageProps):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'contact'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/contact',locale});}
export default async function ContactPage({searchParams}:ContactPageProps){const t=await getTranslations('contact');return <main><PageHero eyebrow={t('eyebrow')} bgWord={t("eyebrow")} line1={t('line1')} line2={t('line2')} text={t('heroText')}/><section className="bg-ivory py-16 sm:py-20 lg:py-24"><div className="mx-auto grid w-[90%] max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"><Reveal><h2 className="font-heading text-[clamp(2.5rem,8vw,4.5rem)] uppercase leading-[0.92] text-burgundy">{t('title')}</h2><p className="mt-6 max-w-md text-base leading-relaxed text-texts sm:text-lg">{t('intro')}</p></Reveal><Reveal delay={150}><Suspense fallback={<ContactForm/>}><ContactRequestForm searchParams={searchParams}/></Suspense></Reveal></div></section></main>;}
