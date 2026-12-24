import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Цербер — Кинологический центр | Профпереподготовка по кинологии',
    template: '%s | Цербер — Кинологический центр',
  },
  description:
    'Дистанционное обучение по кинологии и служебной кинологической деятельности. Диплом установленного образца, ФИС ФРДО, рассрочка, налоговый вычет 13%.',
  keywords: [
    'обучение на кинолога',
    'профессиональная переподготовка кинология',
    'курсы кинолога дистанционно',
    'служебная кинологическая деятельность',
    'кинолог Уфа',
    'Цербер кинологический центр',
  ],
  authors: [{ name: 'Цербер — Кинологический центр' }],
  openGraph: {
    title: 'Цербер — Кинологический центр',
    description: 'Профессиональная переподготовка по кинологии и служебной кинологической деятельности. Диплом и ФИС ФРДО.',
    url: BASE_URL,
    siteName: 'Цербер — Кинологический центр',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Цербер — Кинологический центр',
    description: 'Дистанционное обучение кинологов. Диплом, ФИС ФРДО, рассрочка.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="bg-white text-stone-900 antialiased">
        <Header />
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}