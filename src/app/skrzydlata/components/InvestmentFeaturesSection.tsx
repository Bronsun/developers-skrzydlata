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
      icon: <Straighten />,
      title: "Dwa warianty metrażu",
      description: "Sendom Premium z antresolą (pow. użytkowa 108 m², po podłodze 130 m²) oraz Sendom Comfort (pow. użytkowa 111,5 m², po podłodze 140 m²).",
    },
    {
      icon: <WorkspacePremium />,
      title: "Wysoki standard",
      description: "Stolarka drewniana 3‑szybowa z oknem przesuwnym HS, ogrzewanie podłogowe niskotemperaturowe, wykończone ściany w gładzi, stelaże GROHE, pokrycie NOVATIK.",
    },
    {
      icon: <EnergySavingsLeaf />,
      title: "Energooszczędność",
      description: "Fotowoltaika 6,4 kWp, pompa ciepła powietrze-woda Panasonic 7 kW ALL IN ONE, rekuperacja ZEHNDER z odzyskiem ciepła, klimatyzacja 3 jednostki.",
    },
    {
      icon: <Place />,
      title: "Świetna lokalizacja",
      description: "Siedlisko, ul. Akacjowa – działki 700-800 m², blisko Łodzi (15 min) i Zgierza (5 min), kameralne osiedle tylko 6 domów.",
    },
    {
      icon: <DirectionsTransit />,
      title: "Doskonała komunikacja",
      description: "Łódź 15 min, Zgierz 5 min, Autostrada A‑1 10 min, przystanek ŁKA 2 min. Dojazd asfaltowy, początek Parku Wzniesień Łódzkich.",
    },
    {
      icon: <Park />,
      title: "Zieleń i rekreacja",
      description: "Początek Krajobrazowego Parku Wzniesień Łódzkich, luźna zabudowa, pola, łąki, lasek, rzeczka, staw.",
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
