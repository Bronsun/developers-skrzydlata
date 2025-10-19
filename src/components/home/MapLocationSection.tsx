"use client";
import { Box, Container, Typography, Grid, Card, Stack } from "@mui/material";
import { AnimatedSection } from "./AnimatedSection";

export const MapLocationSection = () => {
  return (
    <Box
      id="lokalizacja"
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
            Doskonała komunikacja
          </Typography>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 6,
              color: (theme) => theme.palette.primary.main,
            }}
          >
            Lokalizacja Apartamentów Arturówek
          </Typography>
        </AnimatedSection>
        <Grid
          container
          spacing={6}
          alignItems="center"
          sx={{
            justifyItems: "center",
            justifyContent: "center",
          }}
        >
          <Grid item xs={12} md={5}>
            <AnimatedSection direction="left" delay={0.3}>
              <Box sx={{ p: 3, height: "100%" }}>
                <Stack spacing={2}>
                  <Card sx={{ padding: 5 }}>
                    <Typography
                      variant="overline"
                      sx={{
                        letterSpacing: 3,
                        color: "text.secondary",
                      }}
                    >
                      Adres:
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "bold" }}
                    >
                      {" "}
                      ul. Skrzydlata 27, Bałuty
                      Łódź, łódzkie
                    </Typography>
                  </Card>
                  <Card sx={{ padding: 5 }}>
                    <Typography
                      variant="overline"
                      sx={{
                        letterSpacing: 3,
                        color: "text.secondary",
                      }}
                    >
                      Komunikacja:
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "bold" }}
                    >
                      {" "}
                      Przystanek autobusowy 150m, tramwajowy 400m, dworzec kolejowy 300m. 
                      Centrum Łodzi 15 min, A1 i A2 15 min
                    </Typography>
                  </Card>
                  <Card sx={{ padding: 5 }}>
                    <Typography
                      variant="overline"
                      sx={{
                        letterSpacing: 3,
                        color: "text.secondary",
                      }}
                    >
                      W pobliżu:
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "bold" }}
                    >
                      Las Łagiewnicki 10m, Arturówek (stawy, plaże, park linowy) 700m,
                      przedszkole 700m, szkoła 900m, supermarket 500m
                    </Typography>
                  </Card>
                </Stack>
              </Box>
            </AnimatedSection>
          </Grid>
          <Grid item xs={12} md={7}>
            <AnimatedSection direction="right" delay={0.4}>
              <Card
                sx={{
                  p: 0,
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: 3,
                  boxShadow: 6,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: 320, md: 420 },
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2432.7!2d19.4823!3d51.7917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471a34f1c8c0e8a5%3A0x8a1c5e5d6a8c5e5d!2sSkrzydlata%2027%2C%20%C5%81%C3%B3d%C5%BA!5e0!3m2!1spl!2spl!4v1729267200000!5m2!1spl!2spl"
                    style={{
                      border: 0,
                      width: "100%",
                      height: "100%",
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </Box>
              </Card>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
