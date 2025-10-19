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
            Wygodny dojazd z każdego kierunku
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
            Wyśmienita lokalizacja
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
                      ul. Akacjowa, 95‑002
                      Siedlisko (przy granicy z Łodzią)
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
                      Dojazdy:
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "bold" }}
                    >
                      {" "}
                      ŁKA 2 min, Łódź 15 min,
                      Zgierz 5 min, Autostrada A-1 10 min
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
                      Okolica:
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "bold" }}
                    >
                      Krajobrazowy Park Wzniesień Łódzkich,
                      luźna zabudowa, pola, łąki, las, rzeczka, staw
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
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3812.333500690189!2d19.472994291694707!3d51.88821225814418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1spl!2spl!4v1757769515857!5m2!1spl!2spl"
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
