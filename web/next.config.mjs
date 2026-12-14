// When set (e.g. https://bucket.s3.ap-south-1.amazonaws.com or a CloudFront URL),
// /media/* and /StaticPdf/* are redirected to that host instead of served from public/.
// Must be set at build time (`npm run build`), since redirects are compiled into the build.
const ASSET_BASE_URL = process.env.ASSET_BASE_URL?.replace(/\/+$/, '');

const assetRedirects = ASSET_BASE_URL
  ? ['media', 'StaticPdf'].map((dir) => ({
      source: `/${dir}/:path*`,
      destination: `${ASSET_BASE_URL}/${dir}/:path*`,
      permanent: false,
    }))
  : [];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
  async redirects() {
    return [
      ...assetRedirects,
      {
        source: '/Home/PrivacePolicy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/Home/PrivacyPolicy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/home/privacepolicy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/home/privacypolicy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/Home/Commity',
        destination: '/committees',
        permanent: true,
      },
      {
        source: '/home/commity',
        destination: '/committees',
        permanent: true,
      },
      {
        source: '/Home/Committees',
        destination: '/committees',
        permanent: true,
      },
      {
        source: '/home/committees',
        destination: '/committees',
        permanent: true,
      },
      {
        source: '/Officers/Grivence',
        destination: '/grievance-redressal',
        permanent: true,
      },
      {
        source: '/officers/grivence',
        destination: '/grievance-redressal',
        permanent: true,
      },
      {
        source: '/Home/AgriUniversities',
        destination: '/agricultural-universities',
        permanent: true,
      },
      {
        source: '/student',
        destination: '/students',
        permanent: true,
      },
      {
        source: '/Student',
        destination: '/students',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
