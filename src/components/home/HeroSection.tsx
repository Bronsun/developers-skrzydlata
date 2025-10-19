"use client";
import { Box, Container, Typography, Button, Stack, Chip } from "@mui/material";

import Image from "next/image";
import Link from "next/link";
import img2 from "@/assets/skrzydlata-hero.jpg";
import { AnimatedSection } from "./AnimatedSection";

interface DeveloperInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
}

interface HeroSectionProps {
  developerInfo: DeveloperInfo;
}

export const HeroSection = ({ developerInfo }: HeroSectionProps) => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        color: "common.white",
        overflow: "hidden",
      }}
    >
      {/* Background image with premium dark overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <Image
          src={img2}
          alt="Apartamenty Arturówek – Skrzydlata 27, Łódź"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.7) 100%)",
          }}
        />
      </Box>

      {/* Centered content */}
      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            py: 10,
          }}
        >
          <AnimatedSection delay={0.2}>
            <Typography
              variant="overline"
              sx={{
                letterSpacing: 4,
                opacity: 0.9,
              }}
            >
              {developerInfo.tagline}
            </Typography>
          </AnimatedSection>
          <AnimatedSection delay={0.4}>
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontWeight: 800,
                mb: 3,
                fontSize: {
                  xs: "2.5rem",
                  md: "4rem",
                  lg: "4.75rem",
                },
                lineHeight: 1.05,
                color: "common.white",
              }}
            >
              Apartamenty Arturówek
            </Typography>
          </AnimatedSection>
          <AnimatedSection delay={0.6}>
            <Typography
              variant="h5"
              sx={{
                opacity: 0.95,
                maxWidth: 820,
                mb: 4,
                lineHeight: 1.6,
                color: "common.white",
              }}
            >
              Kameralna inwestycja klasy PREMIUM z bezpośrednim dostępem do Lasu Łagiewnickiego. Skrzydlata 27, Łódź.
            </Typography>
          </AnimatedSection>
          <AnimatedSection delay={0.8}>
            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
              sx={{ justifyContent: "center" }}
            >
              <Button
                component={Link}
                href="#o-inwestycji"
                variant="contained"
                color="secondary"
                size="large"
              >
                O inwestycji
              </Button>
              <Button
                component={Link}
                href="#dostepne-domy"
                variant="outlined"
                size="large"
                sx={{
                  borderColor:
                    "rgba(255,255,255,0.9)",
                  color: "common.white",
                }}
              >
                Sprawdź dostępne apartamenty
              </Button>
            </Stack>
          </AnimatedSection>
        
        </Box>
      </Container>
    </Box>
  );
};
