// src/app/layout.tsx

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MainWrapper from '@/components/MainWrapper';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const merriweather = localFont({
  src: [
    {
      path: './fonts/merriweather-v33-latin-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/merriweather-v33-latin-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-merriweather',
  display: 'swap',
});

const roboto = localFont({
  src: [
    {
      path: './fonts/roboto-v51-latin-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/roboto-v51-latin-500.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/roboto-v51-latin-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-roboto',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://historiaintelectualufmg.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'História Intelectual | Pesquisa e Extensão',
    template: '%s | História Intelectual',
  },
  description:
    'Pesquisa e Extensão — Catálogo editorial de acesso aberto em História Intelectual (UFMG / Selo Cronópios).',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'História Intelectual',
    title: 'História Intelectual | Pesquisa e Extensão',
    description:
      'Pesquisa e Extensão — Catálogo editorial de acesso aberto em História Intelectual (UFMG / Selo Cronópios).',
    images: [
      {
        url: '/logo-600.png',
        width: 600,
        height: 200,
        alt: 'Logo História Intelectual: Pesquisa e Extensão (UFMG)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/logo-600.png'],
    title: 'História Intelectual | Pesquisa e Extensão',
    description:
      'Pesquisa e Extensão — Catálogo editorial de acesso aberto em História Intelectual (UFMG / Selo Cronópios).',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${merriweather.variable} ${roboto.variable}`}
    >
      <body className="bg-background text-text">
        <Header />
        <MainWrapper>{children}</MainWrapper>
        <Footer />
        {gtmId && (
          <>
            <Script id="google-tag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
              `}
            </Script>
            <Script
              src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
              strategy="afterInteractive"
            />
          </>
        )}
        <Analytics />
      </body>
    </html>
  );
}
