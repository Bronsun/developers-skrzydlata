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

import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { InvestmentFeaturesSection } from "./components/InvestmentFeaturesSection";
import { InvestmentImageSection } from "./components/InvestmentImageSection";
import { MapLocationSection } from "./components/MapLocationSection";
import { SurroundingsImageSection } from "./components/SurroundingsImageSection";
import { AvailableHousesSection } from "./components/AvailableHousesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { FooterSection } from "./components/FooterSection";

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

  // Brand & contact for EDU MONIKA BUDRYN
  const developerInfo = {
    name: "EDU MONIKA BUDRYN",
    legalName: "EDU MONIKA BUDRYN",
    tagline: "Apartamenty klasy PREMIUM w sercu Łagiewnik",
    description: "Kameralna inwestycja Apartamenty Arturówek przy ul. Skrzydlata 27 w Łodzi. Wysokiej jakości wykończenie, bliskość natury i szybkie połączenie z centrum miasta.",
    phone: "502 532 859",
    email: "biuro@bud-haus.com.pl",
    address: "ul. Orzeszkowej 42/3, 91-479 Łódź",
  };

  // Generate structured data for the homepage
  const structuredData = [
    generateOrganizationStructuredData(),
    generateResidentialComplexStructuredData(),
    generateBreadcrumbStructuredData([
      { name: "EDU MONIKA BUDRYN", url: "https://budhaus.pl" }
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
        title="Skrzydlata - Nowoczesne mieszkania blisko centrum Łodzi"
        description="Kameralne inwestycja w Łagiewnikach oferująca nowoczesne mieszkania z wysokim standardem wykończenia, zielonym otoczeniem i doskonałą infrastrukturą."
        url="https://skrzydlata.budhaus.pl"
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
        <AvailableHousesSection houseProperties={houseProperties} formatPrice={formatPrice} />
        <TestimonialsSection />
        <ContactSection developerInfo={developerInfo} />
        <FooterSection developerInfo={developerInfo} />
      </Box>
    </>
  );
}
