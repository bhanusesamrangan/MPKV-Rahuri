import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import ClientProviders from '@/components/ClientProviders';
import { JsonLd } from '@/components/JsonLd';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin', 'devanagari'],
  variable: '--font-poppins-var',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mpkv.ac.in'),
  title: {
    default: 'Mahatma Phule Krishi Vidyapeeth (Agriculture University), Rahuri | मफुकृवि राहुरी',
    template: '%s | MPKV Rahuri',
  },
  description:
    'Official Portal of Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri, Dist. Ahilyanagar, Maharashtra. State Agricultural University accredited "A" Grade by ICAR. Premier agricultural education, research, certified seeds, farm implements, and farmer advisories.',
  keywords: [
    'MPKV',
    'MPKV Rahuri',
    'Mahatma Phule Krishi Vidyapeeth',
    'Agriculture University Rahuri',
    'Agriculture University Maharashtra',
    'ICAR Accredited University A Grade',
    'Seed Availability Rahuri',
    'Phule Vikram Chickpea',
    'Phule Samadhan Wheat',
    'Sugarcane CoM 0265',
    'Pomegranate Bhagwa',
    'Government College of Agriculture Pune',
    'Dr Annasaheb Shinde Government College of Agricultural Engineering & Technology Rahuri',
    'Government Post Graduate Institute Rahuri',
    'Krishi Vigyan Kendra KVK',
    'ATIC Rahuri',
    'Phule Krishi Vahini 90.8 FM',
    'Agro Advisories Maharashtra',
    'Farmer Services Rahuri',
    'Agricultural Engineering Implements',
    'महात्मा फुले कृषि विद्यापीठ',
    'राहुरी',
    'बियाणे उपलब्धता',
    'कृषि महाविद्यालय',
    'कृषी विद्यापीठ',
    'शेती सल्ला',
    'फुले विक्रम हरभरा',
    'फुले समाधान गहू',
  ],
  authors: [
    { name: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri', url: 'https://mpkv.ac.in' },
  ],
  creator: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
  publisher: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/en',
      'mr-IN': '/',
    },
  },
  openGraph: {
    title: 'Mahatma Phule Krishi Vidyapeeth (Agriculture University), Rahuri',
    description:
      'Premier State Agricultural University in Maharashtra accredited "A" Grade by ICAR. Excellence in Agricultural Education, Research, Extension, and Certified Seed Supply.',
    url: 'https://mpkv.ac.in',
    siteName: 'Mahatma Phule Krishi Vidyapeeth (MPKV) Rahuri',
    images: [
      {
        url: '/media/logos/Logo.png',
        width: 800,
        height: 800,
        alt: 'Emblem of Mahatma Phule Krishi Vidyapeeth, Rahuri',
      },
    ],
    locale: 'en_IN',
    alternateLocale: ['mr_IN', 'en_US'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    description:
      'Official Portal of Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri, Maharashtra.',
    images: ['/media/logos/Logo.png'],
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
  icons: {
    icon: [
      { url: '/media/logos/Logo.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/media/logos/Logo.png',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`font-scale-md ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&subset=devanagari,latin&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`min-h-screen flex flex-col bg-[#faf9f6] text-slate-800 antialiased font-sans ${poppins.className}`} suppressHydrationWarning>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
