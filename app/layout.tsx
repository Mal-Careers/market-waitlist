import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://waitlist.malcredit.ph';

export const metadata: Metadata = {
  title: 'Mal Credit | Flexible SME & Personal Lending Waitlist - Philippines',
  description:
    'Join the early access waitlist for Mal Credit in the Philippines. Instant micro-lending & flexible SME growth capital with zero hidden fees and fast digital approval.',
  keywords: [
    'Mal Credit',
    'Philippines Lending',
    'SME Loans Philippines',
    'Personal Loan Waitlist',
    'Micro-lending Metro Manila',
    'Fintech Philippines',
    'Cebu Business Loans',
    'Fast Digital Credit'
  ],
  authors: [{ name: 'Mal Credit Inc.' }],
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Mal Credit | Flexible SME & Personal Lending Waitlist - Philippines',
    description:
      'Empowering Filipino businesses and individuals with instant, transparent micro-lending and growth capital. Reserve your spot for early access.',
    url: baseUrl,
    siteName: 'Mal Credit Philippines',
    locale: 'en_PH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mal Credit | Flexible Lending Waitlist - Philippines',
    description:
      'Empowering Filipino businesses and individuals with instant, transparent micro-lending and growth capital.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      'name': 'Mal Credit Philippines',
      'url': baseUrl,
      'description': 'Flexible SME Growth Capital & Personal Micro-Lending in the Philippines.',
      'sameAs': [
        'https://facebook.com/malcreditph',
        'https://linkedin.com/company/malcredit'
      ]
    },
    {
      '@type': 'WebPage',
      '@id': `${baseUrl}/#webpage`,
      'url': baseUrl,
      'name': 'Mal Credit Waitlist - Philippines Market Launch',
      'isPartOf': { '@id': `${baseUrl}/#organization` },
      'description': 'Sign up for early priority access to Mal Credit lending solutions in Metro Manila, Cebu, Davao, and nationwide.',
      'inLanguage': 'en-PH'
    },
    {
      '@type': 'FinancialProduct',
      'name': 'Mal SME & Micro-Lending',
      'category': 'Loans & SME Credit',
      'provider': { '@id': `${baseUrl}/#organization` },
      'areaServed': 'PH',
      'description': 'Transparent, fast digital lending for business expansion and personal liquidity in the Philippines.'
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="bg-[#090d16] text-gray-100 antialiased selection:bg-emerald-500 selection:text-slate-950" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
