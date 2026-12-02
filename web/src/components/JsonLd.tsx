import React from 'react';

export const JsonLd: React.FC = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. Primary Educational and Government Organization
      {
        '@type': ['EducationalOrganization', 'GovernmentOrganization', 'CollegeOrUniversity'],
        '@id': 'https://mpkv.ac.in/#organization',
        name: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
        alternateName: [
          'MPKV Rahuri',
          'MPKV',
          'म.फु.कृ.वि. राहुरी',
          'महात्मा फुले कृषि विद्यापीठ'
        ],
        url: 'https://mpkv.ac.in',
        logo: {
          '@type': 'ImageObject',
          url: 'https://mpkv.ac.in/media/logos/Logo.png',
          width: 800,
          height: 800,
          caption: 'Mahatma Phule Krishi Vidyapeeth Official Seal'
        },
        image: 'https://mpkv.ac.in/media/logos/Logo.png',
        description:
          'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri is a premier State Agricultural University in Maharashtra, accredited "A" Grade by ICAR. Providing agricultural education across 15 constituent colleges, cutting-edge crop research, certified seed production, and agricultural extension services.',
        foundingDate: '1969',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Central University Headquarters, Rahuri',
          addressLocality: 'Rahuri',
          addressRegion: 'Maharashtra',
          postalCode: '413722',
          addressCountry: 'IN'
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+91-2426-243208',
            contactType: 'general administration',
            availableLanguage: ['English', 'Marathi', 'Hindi']
          },
          {
            '@type': 'ContactPoint',
            telephone: '+91-2426-243338',
            contactType: 'central seed desk hotline',
            availableLanguage: ['English', 'Marathi']
          }
        ],
        sameAs: [
          'https://en.wikipedia.org/wiki/Mahatma_Phule_Krishi_Vidyapeeth',
          'https://mpkv.irins.org/'
        ]
      },

      // 2. WebSite with Google Sitelinks Searchbox SearchAction
      {
        '@type': 'WebSite',
        '@id': 'https://mpkv.ac.in/#website',
        url: 'https://mpkv.ac.in',
        name: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
        alternateName: 'MPKV Portal',
        publisher: {
          '@id': 'https://mpkv.ac.in/#organization'
        },
        inLanguage: ['mr', 'en'],
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://mpkv.ac.in/search?q={search_term_string}'
          },
          'query-input': 'required name=search_term_string'
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};
