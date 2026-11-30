import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/media/', '/media/logos/', '/media/images/', '/'],
      },
    ],
    sitemap: 'https://mpkv.ac.in/sitemap.xml',
    host: 'https://mpkv.ac.in',
  };
}
