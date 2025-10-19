"use client";
import { Box, Container, Typography, Grid, Card, useTheme } from "@mui/material";
import Image from "next/image";
import img20 from "@/assets/zdjecie20.png";
import img21 from "@/assets/Zdjecie21.png";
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
                Wyjątkowe piękno Siedliska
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
                Zamieszkaj w sercu zielonego Siedliska.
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
                Osiedle Słoneczne Siedlisko powstaje w malowniczej miejscowości Siedlisko, 
                tuż przy granicy z Łodzią. To kameralna lokalizacja o wyjątkowym charakterze, 
                gdzie spokój podmiejskiego życia łączy się z doskonałą komunikacją z centrum 
                Łodzi. Okolica od lat przyciąga rodziny poszukujące harmonii między miejskim 
                komfortem a bliskością natury.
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
                    alt="Siedlisko - zielona okolica"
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
                    alt="Park Wzniesień Łódzkich"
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
                Dotyk natury każdego dnia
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
                Natura na wyciągnięcie ręki? To właśnie tutaj.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  color: "text.primary",
                }}
              >
                Siedlisko często nazywane jest "zielonymi płucami okolic Łodzi". 
                Nie bez przyczyny! Okolica graniczy z Parkiem Wzniesień Łódzkich, 
                rozległymi lasami i terenami rekreacyjnymi. Przez okolicę przepływają 
                malownicze strumyki, a krajobraz urozmaicają łąki i zadrzewienia. 
                To idealne miejsce do biegania, jazdy na rowerze czy długich spacerów 
                wśród dzikiej przyrody - a jednocześnie zaledwie 15 minut do centrum Łodzi.
              </Typography>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
