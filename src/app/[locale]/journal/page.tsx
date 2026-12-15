import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {JournalHero} from '@/components/journal/JournalHero';
import {JournalFeed} from '@/components/journal/JournalFeed';
import type {Post} from '@/lib/posts';
import {createPageMetadata} from '@/lib/seo';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations({locale,namespace:'journal'});return createPageMetadata({title:t('metaTitle'),description:t('metaDescription'),path:'/journal',locale});}
export default async function JournalPage(){const t=await getTranslations('journal');const posts=t.raw('posts') as Post[];const categories=t.raw('categories') as string[];return <main><JournalHero/><JournalFeed posts={posts} categories={categories}/></main>;}
