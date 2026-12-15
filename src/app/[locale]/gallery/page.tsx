import type {Metadata} from 'next';
import {GalleryContent} from '@/components/gallery/GalleryContent';
import {GalleryHero} from '@/components/gallery/GalleryHero';
import {createPageMetadata} from '@/lib/seo';
import {getTranslations} from 'next-intl/server';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'gallery'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/gallery',locale});}
export default function GalleryPage(){return <><GalleryHero/><GalleryContent/></>;}
