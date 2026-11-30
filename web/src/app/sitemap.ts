import type { MetadataRoute } from 'next';
import manifestRaw from '@/data/scraped/page-manifest.json';

const BASE_URL = 'https://mpkv.ac.in';

interface ManifestPage {
  slug: string;
  parentMenu?: string;
  submenuGroup?: string;
}

interface PageManifest {
  generatedAt?: string;
  pages: ManifestPage[];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const manifest = manifestRaw as PageManifest;
  const currentDate = new Date();

  // Core High-Priority Portal Landing Pages
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/seeds-availability`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/farm-implements`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/nursery-stock`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/education/at-a-glance`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/education/constituent-colleges`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/research/at-a-glance`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/research/varieties`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/alumni`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // Set to avoid duplicate URLs
  const seenUrls = new Set<string>(coreRoutes.map((r) => r.url));
  const dynamicRoutes: MetadataRoute.Sitemap = [];

  const manifestDate = manifest.generatedAt ? new Date(manifest.generatedAt) : currentDate;

  (manifest.pages || []).forEach((page) => {
    const pageUrl = `${BASE_URL}/${page.slug}`;

    if (!seenUrls.has(pageUrl)) {
      seenUrls.add(pageUrl);

      // Prioritize primary educational and research sections
      let priority = 0.7;
      let changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly';

      if (page.parentMenu === 'Education' || page.parentMenu === 'Research') {
        priority = 0.8;
        changeFrequency = 'weekly';
      } else if (page.parentMenu === 'Farmer Services' || page.parentMenu === 'Extension') {
        priority = 0.8;
        changeFrequency = 'weekly';
      } else if (page.parentMenu === 'Officers' || page.parentMenu === 'Students') {
        priority = 0.75;
      }

      dynamicRoutes.push({
        url: pageUrl,
        lastModified: manifestDate,
        changeFrequency,
        priority,
      });
    }
  });

  return [...coreRoutes, ...dynamicRoutes];
}
