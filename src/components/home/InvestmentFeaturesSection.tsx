"use client";
import { Box, Container, Typography, Grid, Card, Stack, Avatar, alpha, useTheme } from "@mui/material";
import {
  Straighten,
  WorkspacePremium,
  EnergySavingsLeaf,
  Place,
  DirectionsTransit,
  Park,
} from "@mui/icons-material";
import { AnimatedSection } from "./AnimatedSection";

export const InvestmentFeaturesSection = () => {
  const theme = useTheme();

  const features = [
    {
      icon: <WorkspacePremium />,
      title: "Nowoczesna architektura",
      description: "Zabudowa bliźniacza realizowana w wysokim standardzie z najlepszych materiałów budowlanych.",
    },
    {
      icon: <Straighten />,
      title: "Wysokie wykończenie",
      description: "Duże przeszklenia (aluminium 3 szyby, drzwi przesuwne typu HS), przestronne tarasy wykończone płytami gresowymi i szklanymi balustradami.",
    },
    {
      icon: <EnergySavingsLeaf />,
      title: "Ogrzewanie podłogowe",
      description: "Komfortowe ogrzewanie podłogowe w całym mieszkaniu zapewniające równomierne rozprowadzenie ciepła.",
    },
    {
      icon: <Place />,
      title: "Prestiżowa lokalizacja",
      description: "Vis a Vis Las Łagiewnicki - wyjątkowe położenie w prestiżowej, willowej, zielonej dzielnicy miasta na Arturówku.",
    },
    {
      icon: <DirectionsTransit />,
      title: "Doskonała komunikacja",
      description: "Szybki dojazd do centrum miasta (15 minut) oraz do A1 i A2 (15 minut). Przystanek autobusowy 150m, tramwajowy 400m, dworzec kolejowy 300m.",
    },
    {
      icon: <Park />,
      title: "Bliskość natury i rekreacji",
      description: "5 minut spacerem do centrum Arturówka (stawy, plaże, place zabaw, park linowy, wypożyczalnia sprzętu wodnego, gastronomia). Bezpośredni dostęp do Lasu Łagiewnickiego.",
    },
  ];

  return (
    <Box
      sx={{
        py: 10,
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <AnimatedSection>
          <Typography
            variant="overline"
            sx={{
              letterSpacing: 3,
              color: "text.secondary",
            }}
          >
            Nowy standard
          </Typography>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 6,
              color: theme.palette.primary.main,
            }}
          >
            Atuty inwestycji
          </Typography>
        </AnimatedSection>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <AnimatedSection delay={0.1 * (index + 1)}>
                <Card sx={{ p: 3, height: "100%" }}>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
                  >
                    <Avatar
                      sx={{
                        bgcolor: alpha(
                          theme.palette.primary.main,
                          0.1
                        ),
                        color: theme.palette.primary.main,
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700 }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
