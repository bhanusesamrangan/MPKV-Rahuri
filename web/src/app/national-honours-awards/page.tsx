import type { Metadata } from 'next';
import { NationalHonoursAwardsView } from '@/views/About/NationalHonoursAwardsView';

export const metadata: Metadata = {
  title: 'National Honours & Awards | MPKV Rahuri',
  description:
    'Explore Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri’s ICAR Grade "A" national standing, PPV&FRA Plant Genome Saviour awards, Best AICRP Research Centre awards, and state honours.',
};

export default function NationalHonoursAwardsPage() {
  return <NationalHonoursAwardsView />;
}
