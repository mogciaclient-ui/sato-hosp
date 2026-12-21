import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/site';
export const metadata: Metadata = {title:{default:'佐藤病院｜医療法人 二輝会',template:'%s｜佐藤病院'},description:'長崎県諫早市小長井町の佐藤病院 外来・入院・人間ドック・通所リハビリまで、地域の皆様の健康と生活を支えます'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="ja"><body><a className="skip" href="#main">本文へスキップ</a><Header/>{children}<Footer/></body></html>}
