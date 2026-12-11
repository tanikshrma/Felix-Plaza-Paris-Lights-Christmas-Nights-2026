import type { Metadata, Viewport } from 'next';
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  DM_Sans,
  Dosis,
} from 'next/font/google';
import './globals.css';
import { getSiteUrl } from '@/lib/site-url';
import MetaPixel from '@/components/MetaPixel';

const cinzelDecorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-cinzel-decorative',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const dosis = Dosis({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dosis',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const pageTitle = 'Paris Lights & Christmas Nights 2026 | Felix Plaza Gurugram';
const pageDescription =
  'Celebrate Christmas at Felix Plaza, Sector 82A, Gurugram, from 12th to 31st December 2026. Discover festive experiences, Christmas flea markets, Santa meet and greet, carol singing and more.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'Felix Plaza Gurugram',
    'Paris Lights and Christmas Nights 2026',
    'Christmas event Gurugram',
    'Sector 82A Gurugram Christmas celebration',
    'Christmas Flea Market Gurugram',
    'Santa Meet and Greet Gurugram',
    'Christmas Pet Show Gurugram',
    'Christmas Carol Singing Felix Plaza',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'website',
    siteName: 'Felix Plaza',
    locale: 'en_IN',
    url: '/',
    images: [
      {
        url: '/assets/campaign/og-christmas-2026.jpg',
        width: 1200,
        height: 630,
        alt: 'Paris Lights & Christmas Nights 2026 at Felix Plaza Gurugram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/assets/campaign/og-christmas-2026.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#780B0D',
  width: 'device-width',
  initialScale: 1,
};

const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Paris Lights & Christmas Nights',
  description: pageDescription,
  startDate: '2026-12-12',
  endDate: '2026-12-31',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  image: [`${siteUrl}/assets/campaign/og-christmas-2026.jpg`],
  location: {
    '@type': 'Place',
    name: 'Felix Plaza',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 82A',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cormorantGaramond.variable} ${dmSans.variable} ${dosis.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[#780B0D] text-[#33251F] antialiased selection:bg-[#D9B46C]/40 selection:text-[#33251F]"
        suppressHydrationWarning
      >
        <MetaPixel />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
