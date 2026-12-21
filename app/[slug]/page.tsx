import {notFound} from 'next/navigation';
import {Suspense} from 'react';
import {pages} from '@/lib/data';
import {PageHero} from '@/components/site';
import {About,Outpatient,Hospitalization,Checkup,Facility,DayCare,Recruit,Access,News,Contact,Faq,Privacy,Sitemap} from '@/components/pages';
const components:Record<string,React.ComponentType>={about:About,outpatient:Outpatient,hospitalization:Hospitalization,checkup:Checkup,facility:Facility,'day-care':DayCare,recruit:Recruit,access:Access,news:News,contact:Contact,faq:Faq,privacy:Privacy,sitemap:Sitemap};
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:pages[slug]?.title}}
export default async function Detail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page=pages[slug];const Content=components[slug];if(!page||!Content)notFound();return <main id="main"><PageHero {...page}/><div className="content page-content"><Suspense fallback={<p>読み込み中...</p>}><Content/></Suspense></div></main>}
