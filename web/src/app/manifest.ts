import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mahatma Phule Krishi Vidyapeeth, Rahuri | मफुकृवि राहुरी',
    short_name: 'MPKV Rahuri',
    description:
      'Official Portal of Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri, Maharashtra. State Agricultural University accredited "A" Grade by ICAR.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf9f6',
    theme_color: '#1e4832',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/media/logos/Logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
