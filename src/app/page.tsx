"use client";
import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { db } from "@/lib/supabase";
import { Investment, Property } from "@/types";
import SEO from "@/components/SEO";
import {
  generateOrganizationStructuredData,
  generateResidentialComplexStructuredData,
  generateBreadcrumbStructuredData,
} from "@/utils/structuredData";
import {
  HeroSection,
  LocationSection,
  InvestmentFeaturesSection,
  InvestmentImageSection,
  MapLocationSection,
  SurroundingsImageSection,
  AvailableHousesSection,
  TestimonialsSection,
  ContactSection,
  FooterSection,
} from "@/components/home";

export default function HomePage() {
  // Add smooth scrolling to html element
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const [investments, setInvestments] = useState<Investment[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Brand & contact for BUD Haus
  const developerInfo = {
    name: "BUD Haus",
    legalName: "BUD HAUS sp. z o.o.",
    tagline: "Nowoczesne, energooszczędne domy – komfort, ekologia, oszczędność",
    description: "Kameralne osiedle 6 domów w Siedlisku przy ul. Akacjowej – blisko Łodzi i Zgierza. Wysoki standard, fotowoltaika, pompa ciepła, rekuperacja.",
    phone: "502 532 859",
    email: "biuro@bud-haus.com.pl",
    address: "ul. Orzeszkowej 42, 91-479 Łódź",
  };

  // Generate structured data for the homepage
  const structuredData = [
    generateOrganizationStructuredData(),
    generateResidentialComplexStructuredData(),
    generateBreadcrumbStructuredData([
      { name: "BUD Haus", url: "https://budhaus.pl" }
    ]),
  ];

  useEffect(() => {
    async function fetchData() {
      try {
        const [investmentsData, propertiesData] = await Promise.all([
          db.getInvestments(),
          db.getProperties(),
        ]);
        setInvestments(investmentsData);
        setProperties(propertiesData);
        setFeaturedProperties(propertiesData.slice(0, 6));
      } catch {
        // Silent fail for landing
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("pl-PL", {
      style: "currency",
      currency: "PLN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);

  const houseProperties = featuredProperties
    .filter((p) => (p as any).type === "dom" && p.status !== "sold")
    .slice(0, 6);

 
  return (
    <>
      {/* SEO Component with structured data */}
      <SEO
        title="BUD Haus - Energooszczędne Domy Siedlisko | Łódź, Zgierz"
        description="Kameralne osiedle 6 energooszczędnych domów w Siedlisku przy ul. Akacjowej. Fotowoltaika, pompa ciepła, klimatyzacja. 15 min do Łodzi, 5 min do Zgierza."
        keywords="domy energooszczędne, Siedlisko, Łódź, Zgierz, fotowoltaika, pompa ciepła, klimatyzacja, BUD Haus, domy jednorodzinne, osiedle, ul. Akacjowa, deweloper, domy na sprzedaż, energooszczędność, dom ekologiczny"
        url="https://budhaus.pl"
        type="website"
        structuredData={structuredData}
      />

      {/* Main content with semantic HTML5 structure */}
      <Box component="main" role="main">
        <HeroSection developerInfo={developerInfo} />
        <LocationSection />
        <InvestmentFeaturesSection />
        <InvestmentImageSection />
        <MapLocationSection />
        <SurroundingsImageSection />
        <AvailableHousesSection 
          houseProperties={houseProperties} 
          formatPrice={formatPrice} 
        />
        <TestimonialsSection />
        <ContactSection developerInfo={developerInfo} />
        <FooterSection developerInfo={developerInfo} />
      </Box>
    </>
  );
}
