import type { Metadata } from 'next';
import { SearchResultsClient } from './SearchResultsClient';

export const metadata: Metadata = {
  title: 'Search University Portal | MPKV Rahuri',
  description:
    'Search official university records, crop varieties, certified seeds, tenders, recruitment notifications, and constituent colleges at Mahatma Phule Krishi Vidyapeeth, Rahuri.',
  alternates: {
    canonical: '/search',
  },
  openGraph: {
    title: 'Search University Portal | MPKV Rahuri',
    description:
      'Search across 160+ university pages, research varieties, seed stock, e-tenders, and recruitment notifications.',
    url: 'https://mpkv.ac.in/search',
    siteName: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    images: [{ url: '/media/logos/Logo.png', width: 800, height: 800, alt: 'MPKV Portal Search' }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SearchPage() {
  return <SearchResultsClient />;
}
