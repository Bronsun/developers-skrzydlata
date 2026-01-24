import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PropertyDetailsClient from './PropertyDetailsClient';
import { db } from '@/lib/supabase';
import { Property, Investment } from '@/types';
import { generatePropertySlug, isValidPropertySlug } from '@/utils/slugs';

// Enable ISR with revalidation every 60 seconds
export const revalidate = 60;

// UUID validation function
const isUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

interface PropertyPageProps {
  params: {
    slug: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = params;
  
  try {
    let property;
    
    // Check if the parameter is a UUID (for backward compatibility)
    if (isUUID(slug)) {
      property = await db.getProperty(slug);
    } else {
      if (!isValidPropertySlug(slug)) {
        return {
          title: 'Nieprawidłowy adres nieruchomości',
        };
      }
      property = await db.getPropertyBySlug(slug);
    }
    
    if (!property) {
      return {
        title: 'Nieruchomość nie znaleziona',
      };
    }

    const title = `${property.name} - ${property.identifier}`;
    const description = property.description || `${property.type} o powierzchni ${property.floor_area} m² w lokalizacji ${property.city}`;
    const imageUrl = property.primary_image;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: imageUrl ? [imageUrl] : [],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: imageUrl ? [imageUrl] : [],
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Błąd ładowania nieruchomości',
    };
  }
}

// Generate static params for better performance (optional)
export async function generateStaticParams() {
  try {
    // Get all properties and generate their slugs
    const properties = await db.getProperties();
    
    return properties.map((property: Property) => ({
      slug: property.slug || generatePropertySlug(property.name, property.identifier),
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function PropertyDetailsPage({ params }: PropertyPageProps) {
  const { slug } = params;
  
  try {
    let property;
    let investment = null;
    let additionalCosts = [];
    
    // Check if the parameter is a UUID (for backward compatibility)
    if (isUUID(slug)) {
      property = await db.getProperty(slug);
    } else {
      if (!isValidPropertySlug(slug)) {
        notFound();
      }
      property = await db.getPropertyBySlug(slug);
    }
    
    if (!property) {
      notFound();
    }

    // Load investment if property is part of one
    if (property.investment_id) {
      try {
        investment = await db.getInvestment(property.investment_id);
      } catch (investmentError) {
        console.error('Error loading investment data:', investmentError);
        // Don't fail the whole page if investment loading fails
      }
    }

    // Load additional costs
    try {
      additionalCosts = await db.getPropertyAdditionalCosts(property.id) || [];
    } catch (costsError) {
      console.error('Error loading additional costs:', costsError);
    }

    // Pass the server-side data to the client component
    return (
      <PropertyDetailsClient
        property={property}
        investment={investment}
        additionalCosts={additionalCosts}
      />
    );
  } catch (error) {
    console.error('Error loading property details:', error);
    notFound();
  }
}
