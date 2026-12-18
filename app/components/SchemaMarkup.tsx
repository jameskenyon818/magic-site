import React from 'react';

interface SchemaMarkupProps {
  city?: string;
  serviceType?: 'stage-magic' | 'close-up' | 'trade-show';
}

export default function SchemaMarkup({ city, serviceType }: SchemaMarkupProps) {
  const baseUrl = 'https://www.jameskenyonmagic.com/';
  const cityPath = city ? `/cities/${city}-magician` : '';
  const servicePath = serviceType ? `/${serviceType}` : '';
  const fullUrl = (cityPath || servicePath) 
    ? `${baseUrl.replace(/\/$/, '')}${cityPath}${servicePath}`
    : baseUrl;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}#organization`,
        name: 'James Kenyon Magic',
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}images/logo.webp`,
          width: '1024',
          height: '1024'
        },
        sameAs: [
          'https://www.linkedin.com/in/jameskenyonmagic',
          'https://www.instagram.com/jameskenyonmagic'
        ]
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${fullUrl}/#localbusiness`,
        name: city ? `${city} Magician | James Kenyon Magic` : 'Professional Corporate Magician | James Kenyon Magic',
        image: `${baseUrl}images/homepage-hero-og.jpg`,
        description: city 
          ? `Professional ${city} magician for hire. Expert in stage magic shows, close up magic, and trade show entertainment. Available for corporate events, private parties, and special occasions. Book a magician in ${city} today.`
          : 'Professional magician for hire. Expert in stage magic shows, close up magic, and trade show entertainment. Available for corporate events, private parties, and special occasions. Book a magician near me today.',
        url: fullUrl,
        telephone: '+17372354182',
        priceRange: '$$$',
        areaServed: city ? city : 'Nationwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Magic Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Stage Magic Shows',
                description: 'Professional stage magic performances for corporate events and large gatherings'
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Close-Up Magic',
                description: 'Intimate close-up magic performances for small groups and private events'
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Trade Show Magic',
                description: 'Engaging magic performances designed for trade shows and exhibitions'
              }
            }
          ]
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${fullUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@id': baseUrl,
              name: 'Home'
            }
          },
          ...(city ? [{
            '@type': 'ListItem',
            position: 2,
            item: {
              '@id': `${baseUrl}/cities/${city}-magician`,
              name: `${city} Magician`
            }
          }] : []),
          ...(serviceType ? [{
            '@type': 'ListItem',
            position: 3,
            item: {
              '@id': fullUrl,
              name: serviceType.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
            }
          }] : [])
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
} 
