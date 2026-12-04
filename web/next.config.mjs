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
