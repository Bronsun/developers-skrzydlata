"use client";
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  Stack, 
  Avatar,
  Divider,
  useTheme
} from "@mui/material";
import { AnimatedSection } from "./AnimatedSection";

export const TestimonialsSection = () => {
  const theme = useTheme();

  const testimonials = [
    {
      name: "Marta P.",
      text: "Dom świetnie trzyma ciepło, rachunki są bardzo niskie. Okolica cicha, idealna dla dzieci.",
    },
    {
      name: "Tomasz Z.",
      text: "Wyposażenie premium i wysoka jakość wykonania. Formalności i kontakt – bez zarzutu. Serdecznie polecam Bud Haus!",
    },
    {
      name: "Mateusz B.",
      text: "Lokalizacja blisko Łodzi, ale w zielonej okolicy. Jesteśmy bardzo zadowoleni z wyboru.",
    },
  ];

  return (
    <Box sx={{ py: 10, bgcolor: "#f8fafc" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          align="center"
          sx={{
            fontWeight: 800,
            mb: 6,
            color: theme.palette.primary.main,
          }}
        >
          Opinie naszych klientów
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((testimonial, i) => (
            <Grid key={i} item xs={12} md={4}>
              <Card
                sx={{ p: 3, height: "100%" }}
              >
                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                  >
                    <Avatar>
                      {testimonial.name.charAt(0)}
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700 }}
                    >
                      {testimonial.name}
                    </Typography>
                  </Stack>
                  <Typography color="text.secondary">
                    "{testimonial.text}"
                  </Typography>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* O firmie BUD Haus */}
        <Divider sx={{ my: 6 }} />
        <AnimatedSection>
          <Typography
            variant="h2"
            align="center"
            sx={{
              fontWeight: 800,
              mb: 6,
              color: theme.palette.primary.main,
            }}
          >
            O firmie BUD Haus Sp. z o.o.
          </Typography>
        </AnimatedSection>
        
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="left">
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: theme.palette.primary.main,
                }}
              >
                Jedyna na rynku niespotykana oferta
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
                Specjalizujemy się w budowie energooszczędnych domów o podwyższonym standardzie deweloperskim 
                z bardzo bogatym wyposażeniem. Nasze kameralne osiedla to niewielkie enklawy spokoju, 
                gdzie każdy szczegół został przemyślany z myślą o komforcie mieszkańców.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  color: "text.primary",
                }}
              >
                Technologia prefabrykowana o konstrukcji drewnianej szkieletowej z bardzo wysokim 
                współczynnikiem ciepła to nasza specjalność. Każdy dom wyposażamy w najnowocześniejsze 
                systemy: pompę ciepła, rekuperację, klimatyzację oraz instalację fotowoltaiczną, 
                zapewniającą niezależność energetyczną i duże oszczędności.
              </Typography>
            </AnimatedSection>
          </Grid>
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="right" delay={0.2}>
              <Card
                sx={{
                  p: 4,
                  bgcolor: theme.palette.primary.main,
                  color: "white",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    color: "white",
                  }}
                >
                  Nasze wartości
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "white" }}>
                     1. Ekologia
                    </Typography>
                    <Typography sx={{ opacity: 0.9 }}>
                      Domy energooszczędne z odnawialną energią
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "white" }}>
                     2. Jakość
                    </Typography>
                    <Typography sx={{ opacity: 0.9 }}>
                      Podwyższony standard deweloperski i premium wyposażenie
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "white" }}>
                      3. Harmonia
                    </Typography>
                    <Typography sx={{ opacity: 0.9 }}>
                      Kameralne osiedla w zielonym otoczeniu
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "white" }}>
                      4. Oszczędność
                    </Typography>
                    <Typography sx={{ opacity: 0.9 }}>
                      Niezależność energetyczna i niskie koszty utrzymania
                    </Typography>
                  </Box>
                </Stack>
              </Card>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
