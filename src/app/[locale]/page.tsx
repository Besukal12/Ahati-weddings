import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {Navbar} from '@/components/ui/Navbar';
import {Marquee} from '@/components/sections/Marquee';
import ServicesSection from '@/components/sections/ServiceSection';
import StylesSection from '@/components/sections/StylesSection';
import {VendorSection} from '@/components/sections/VendorSection';
import {HeroSection} from '@/components/sections/HeroSection';
import {ExperienceSection} from '@/components/sections/ExperienceSection';
import {HomeJournal} from '@/components/journal/HomeJournal';
import {createPageMetadata,SITE_DESCRIPTION,SITE_TITLE} from '@/lib/seo';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'home'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription')||SITE_DESCRIPTION,path:'/',locale});}
export default function HomePage(){return <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-burgundy"><Navbar/><HeroSection/><Marquee/><ServicesSection/><StylesSection/><VendorSection/><ExperienceSection/><HomeJournal/></div>;}
