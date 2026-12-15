import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages,getTranslations,setRequestLocale} from 'next-intl/server';
import {Noto_Sans_Ethiopic, Noto_Serif_Ethiopic} from 'next/font/google';
import Script from 'next/script';
import {JournalCta} from '@/components/journal/JournalCta';
import {Footer} from '@/components/ui/Footer';
import {routing} from '@/i18n/routing';
import {SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL} from '@/lib/seo';
import '../globals.css';

const notoSansEthiopic = Noto_Sans_Ethiopic({subsets:['ethiopic','latin'], variable:'--font-ethiopic-sans', display:'swap', fallback:['Ebrima','Nyala','system-ui','sans-serif']});
const notoSerifEthiopic = Noto_Serif_Ethiopic({subsets:['ethiopic','latin'], variable:'--font-ethiopic-serif', display:'swap', fallback:['Ebrima','Nyala','serif']});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default:SITE_TITLE, template:'%s | Ahati Weddings'},
  description:SITE_DESCRIPTION,
  icons:{icon:[{url:'/icon-logo.png',type:'image/png'}],shortcut:'/icon-logo.png',apple:'/icon-logo.png'},
  openGraph:{type:'website',siteName:SITE_NAME,title:SITE_TITLE,description:SITE_DESCRIPTION,images:[{url:'/icon-logo.png',alt:'Ahati Weddings logo'}]},
  twitter:{card:'summary_large_image',title:SITE_TITLE,description:SITE_DESCRIPTION,images:['/icon-logo.png']}
};

export function generateStaticParams(){return routing.locales.map((locale:string)=>({locale}));}

export default async function LocaleLayout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}){
  const {locale}=await params;
  if(!hasLocale(routing.locales,locale)) notFound();
  setRequestLocale(locale);
  const messages=await getMessages();
  const home=await getTranslations({locale,namespace:"home"});
  const localizedDescription=home("metaDescription");
  const org={"@context":"https://schema.org","@type":"Organization","@id":`${SITE_URL}/#organization`,name:SITE_NAME,url:SITE_URL,logo:{"@type":"ImageObject",url:`${SITE_URL}/icon-logo.png`},description:localizedDescription,address:{"@type":"PostalAddress",addressLocality:home("cityName"),addressCountry:'ET'},areaServed:{"@type":"City",name:home("cityName")}};
  const website={"@context":"https://schema.org","@type":"WebSite","@id":`${SITE_URL}/#website`,url:locale==="am"?`${SITE_URL}/am`:SITE_URL,name:SITE_NAME,description:localizedDescription,publisher:{"@id":`${SITE_URL}/#organization`}};
  return <html lang={locale} className={`${notoSansEthiopic.variable} ${notoSerifEthiopic.variable} h-full antialiased`}>
    <head>
      <Script id="google-tag-manager-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('js',new Date());`}}/>
      <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-WR9NXJQ4" strategy="afterInteractive"/>
    </head>
    <body className={`min-h-full flex flex-col ${locale==='am'?'font-ethiopic':''}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(org).replace(/</g,'\\u003c')}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website).replace(/</g,'\\u003c')}}/>
      <NextIntlClientProvider messages={messages}>{children}<JournalCta/><Footer/></NextIntlClientProvider>
    </body>
  </html>;
}
