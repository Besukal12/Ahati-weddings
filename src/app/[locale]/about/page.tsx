import type {Metadata} from 'next';
import {AboutHero} from '@/components/about/AboutHero';
import {AboutContent} from '@/components/about/AboutContent';
import {createPageMetadata} from '@/lib/seo';
import {getTranslations} from 'next-intl/server';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'about'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/about',locale});}
export default function AboutPage(){return <main><AboutHero/><AboutContent/></main>;}
