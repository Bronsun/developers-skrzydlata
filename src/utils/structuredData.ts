import { Property } from '@/types';

export const generatePropertyStructuredData = (property: Property) => {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "name": property.name,
    "description": property.description || `Energooszczędny dom ${property.name} w Osiedlu Słoneczne Siedlisko`,
    "url": `https://budhaus.pl/properties/${(property as any).slug || property.id}`,
    "identifier": property.id,
    "mainEntity": {
      "@type": "House",
      "name": property.name,
      "description": property.description || `Energooszczędny dom ${property.name}`,
      "floorSize": {
        "@type": "QuantitativeValue",
        "value": property.floor_area,
        "unitCode": "MTK"
      },
      "numberOfRooms": property.rooms,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "ul. Akacjowa",
        "addressLocality": "Siedlisko",
        "postalCode": "95-002",
        "addressCountry": "PL"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.890692,
        "longitude": 19.478374
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Fotowoltaika",
          "value": "6.4 kWp"
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Pompa ciepła",
          "value": "Panasonic 7 kW"
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Klimatyzacja",
          "value": "3 jednostki"
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Rekuperacja",
          "value": "ZEHNDER"
        }
      ]
    },
    "offers": {
      "@type": "Offer",
      "price": property.price_total,
      "priceCurrency": "PLN",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": property.price_total,
        "priceCurrency": "PLN",
        "valueAddedTaxIncluded": true
      },
      "availability": property.status === 'available' ? "https://schema.org/InStock" : 
                      property.status === 'reserved' ? "https://schema.org/PreOrder" : 
                      "https://schema.org/OutOfStock",
      "seller": {
        "@type": "RealEstateAgent",
        "name": "BUD HAUS sp. z o.o.",
        "telephone": "+48502532859",
        "email": "kontakt@budhaus.pl"
      }
    },
    "datePosted": property.created_at,
    "validThrough": "2025-12-31"
  };
};

export const generateOrganizationStructuredData = () => {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "BUD HAUS sp. z o.o.",
    "alternateName": "BUD Haus",
    "url": "https://budhaus.pl",
    "logo": "https://budhaus.pl/logo.png",
    "image": "https://budhaus.pl/og-image.jpg",
    "description": "Deweloper specjalizujący się w budowie energooszczędnych domów jednorodzinnych z wysokim standardem wyposażenia w Siedlisku koło Łodzi i Zgierza.",
    "telephone": "+48502532859",
    "email": "kontakt@budhaus.pl",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ul. Orzeszkowej 42",
      "addressLocality": "Łódź",
      "postalCode": "90-000",
      "addressCountry": "PL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.7592485,
      "longitude": 19.4559833
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Łódź"
      },
      {
        "@type": "City",
        "name": "Zgierz"
      },
      {
        "@type": "City",
        "name": "Siedlisko"
      }
    ],
    "openingHours": "Mo-Fr 09:00-17:00",
    "priceRange": "899000-929000 PLN",
    "paymentAccepted": ["Cash", "Credit Card", "Bank Transfer"],
    "currenciesAccepted": "PLN",
    "sameAs": [
      "https://www.facebook.com/budhaus",
      "https://www.instagram.com/budhaus"
    ]
  };
};

export const generateResidentialComplexStructuredData = () => {
  return {
    "@context": "https://schema.org",
    "@type": "ResidentialComplex",
    "name": "Osiedle Słoneczne Siedlisko",
    "description": "Kameralne osiedle 6 energooszczędnych domów jednorodzinnych z fotowoltaiką, pompą ciepła i klimatyzacją w Siedlisku koło Łodzi",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ul. Akacjowa",
      "addressLocality": "Siedlisko",
      "postalCode": "95-002",
      "addressCountry": "PL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.890692,
      "longitude": 19.478374
    },
    "numberOfUnits": 6,
    "developer": {
      "@type": "Organization",
      "name": "BUD HAUS sp. z o.o.",
      "url": "https://budhaus.pl"
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Fotowoltaika",
        "value": "6.4 kWp na każdy dom"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Pompa ciepła",
        "value": "Panasonic 7 kW ALL IN ONE"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Klimatyzacja",
        "value": "3 jednostki na dom"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Rekuperacja",
        "value": "ZEHNDER z odzyskiem ciepła"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Lokalizacja",
        "value": "15 min do Łodzi, 5 min do Zgierza"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Działka",
        "value": "700-800 m² na dom"
      }
    ]
  };
};

export const generateBreadcrumbStructuredData = (breadcrumbs: { name: string; url: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};

export const generateFAQStructuredData = (faqs: { question: string; answer: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};
