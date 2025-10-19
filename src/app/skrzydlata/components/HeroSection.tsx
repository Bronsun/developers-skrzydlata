"use client";
import { Box, Container, Typography, Button, Stack, Chip } from "@mui/material";
import { SolarPower, Bolt, AcUnit } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";
import img2 from "@/assets/2Zdjecie.png";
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
          alt="Osiedle BUD Haus – Siedlisko, ul. Akacjowa"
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
              Osiedle Słoneczne Siedlisko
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
              Energooszczędne domy o podwyższonym standardzie deweloperskim z bardzo bogatym wyposażeniem 
              na ogrodzonym kameralnym osiedlu (tylko 6 domów). 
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
                Sprawdź dostępne domy
              </Button>
            </Stack>
          </AnimatedSection>
          <AnimatedSection delay={1.0}>
            <Box
              sx={{
                mt: 4,
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: "center",
              }}
            >
              <Chip
                icon={<SolarPower />}
                label="Fotowoltaika 6,4 kWp"
                sx={{
                  bgcolor:
                    "rgba(255, 255, 255, 0.78)",
                  color: "black",
                  mb: 1,
                }}
              />
              <Chip
                icon={<Bolt />}
                label="Pompa ciepła Panasonic"
                sx={{
                  bgcolor:
                    "rgba(255, 255, 255, 0.78)",
                  color: "black",
                  mb: 1,
                }}
              />
              <Chip
                icon={<AcUnit />}
                label="Klimatyzacja 3 jednostki"
                sx={{
                  bgcolor:
                    "rgba(255, 255, 255, 0.78)",
                  color: "black",
                  mb: 1,
                }}
              />
            </Box>
          </AnimatedSection>
        </Box>
      </Container>
    </Box>
  );
};
