import React from 'react';
import { COMPANY_INFO } from '@/lib/company-data';

export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': COMPANY_INFO.name,
    'description': COMPANY_INFO.subTagline,
    'url': 'https://fastnds-bags.com',
    'telephone': COMPANY_INFO.phone,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': `${COMPANY_INFO.address.building}, ${COMPANY_INFO.address.street}`,
      'addressLocality': COMPANY_INFO.address.area,
      'addressRegion': COMPANY_INFO.address.state,
      'postalCode': COMPANY_INFO.address.pincode,
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '19.0412',
      'longitude': '72.8532'
    },
    'openingHours': 'Mo-Sa 09:30-20:00',
    'priceRange': '$$',
    'image': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
