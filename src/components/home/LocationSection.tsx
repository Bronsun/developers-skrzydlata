"use client";
import { Box, Container, Typography, Grid, Card, useTheme } from "@mui/material";
import Image from "next/image";
import img20 from "@/assets/wizu1.jpg";
import img21 from "@/assets/wizu2.jpg";
import { AnimatedSection } from "./AnimatedSection";

export const LocationSection = () => {
  const theme = useTheme();

  return (
    <Box sx={{ py: 10, bgcolor: "#f8fafc" }} id="o-inwestycji">
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <AnimatedSection>
              <Typography
                variant="overline"
                sx={{
                  letterSpacing: 3,
                  color: "text.secondary",
                }}
              >
                Najlepsza lokalizacja w Łodzi
              </Typography>
            </AnimatedSection>
            <AnimatedSection>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 4,
                  color: theme.palette.primary.main,
                  lineHeight: 1.2,
                }}
              >
                Apartamenty Arturówek - prestiżowa dzielnica
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  mb: 4,
                  color: "text.primary",
                }}
              >
                Jest to kameralna inwestycja klasy PREMIUM w zabudowie bliźniaczej realizowana 
                w wysokim standardzie z bezpośrednim dostępem do Lasu Łagiewnickiego! 
                Wyjątkowe położenie w prestiżowej, willowej, zielonej dzielnicy miasta - 
                Łagiewnikach przy ulicy Skrzydlata 27. Propozycja dla nabywców oczekujących 
                wysokiej jakości wykończenia, bliskości natury oraz szybkiego połączenia z centrum miasta.
              </Typography>
            </AnimatedSection>
          </Grid>
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="right" delay={0.2}>
              <Card
                sx={{
                  overflow: "hidden",
                  borderRadius: 3,
                  height: { xs: 280, md: 320 },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <Image
                    src={img20}
                    alt="Arturówek - prestiżowa lokalizacja"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              </Card>
            </AnimatedSection>
          </Grid>
        </Grid>

        <Grid container spacing={8} alignItems="center" sx={{ mt: 8 }}>
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="left" delay={0.3}>
              <Card
                sx={{
                  overflow: "hidden",
                  borderRadius: 3,
                  height: { xs: 280, md: 320 },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <Image
                    src={img21}
                    alt="Las Łagiewnicki i Arturówek"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              </Card>
            </AnimatedSection>
          </Grid>
          <Grid item xs={12} md={6}>
            <AnimatedSection>
              <Typography
                variant="overline"
                sx={{
                  letterSpacing: 3,
                  color: "text.secondary",
                }}
              >
                Rekreacja i aktywny wypoczynek
              </Typography>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 4,
                  color: theme.palette.primary.main,
                  lineHeight: 1.2,
                }}
              >
                Arturówek - raj dla aktywnych
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  color: "text.primary",
                }}
              >
                Pięć minut spacerem do centrum Arturówka, gdzie znajdziesz stawy, plaże, 
                place zabaw, park linowy, wypożyczalnię sprzętu wodnego oraz urozmaiconą 
                gastronomię. Las Łagiewnicki tuż obok - idealne miejsce do biegania, 
                spacerów i jazdy na rowerze. W pobliżu szkoły, przedszkola, markety i 
                supermarkety. To doskonała lokalizacja dla rodzin ceniących bliskość natury 
                przy zachowaniu miejskiego komfortu.
              </Typography>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
