"use client";
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Paper, 
  Stack, 
  Avatar, 
  TextField, 
  MenuItem, 
  Button,
  useTheme
} from "@mui/material";
import { Business, Phone } from "@mui/icons-material";
import Image from "next/image";
import img6 from "@/assets/6Zdjecie.jpg";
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

interface ContactSectionProps {
  developerInfo: DeveloperInfo;
}

export const ContactSection = ({ developerInfo }: ContactSectionProps) => {
  const theme = useTheme();

  return (
    <Box
      id="kontakt"
      sx={{
        position: "relative",
        py: 10,
        color: "white",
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
          src={img6}
          alt="Kontakt - EDU MONIKA BUDRYN"
          fill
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
              "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid
          container
          spacing={8}
          alignItems="center"
        >
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="left">
              <Typography
                variant="h2"
                sx={{ fontWeight: 800, mb: 1, color: "common.white" }}
              >
                Skontaktuj się z nami
              </Typography>
              <Typography
                variant="h5"
                sx={{ opacity: 0.9, mb: 4, color: "common.white"   }}
              >
                Odpowiemy w ciągu 24 godzin
              </Typography>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <Stack spacing={3} sx={{ mb: 4 }}>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.2)",
                    width: 48,
                    height: 48,
                  }}
                >
                  <Business
                    sx={{ color: "white" }}
                  />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "common.white" }}
                  >
                    Biuro sprzedaży
                  </Typography>
                  <Typography>
                    {developerInfo.address}
                  </Typography>
                </Box>
              </Stack>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.2)",
                    width: 48,
                    height: 48,
                  }}
                >
                  <Phone sx={{ color: "white" }} />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "common.white" }}
                  >
                    Telefon
                  </Typography>
                  <Typography>
                    {developerInfo.phone}
                  </Typography>
                </Box>
              </Stack>
            </Stack>
            </AnimatedSection>
          </Grid>
          {/* <Grid item xs={12} md={6}>
            <AnimatedSection direction="right" delay={0.3}>
            <Paper
              elevation={12}
              sx={{
                p: 4,
                background: "#ffffff",
                color: (t) =>
                  t.palette.text.primary,
                borderRadius: 3,
              }}
            >
              <Typography
                variant="h4"
                align="center"
                sx={{
                  fontWeight: 800,
                  color:
                    theme.palette.primary.main,
                  mb: 3,
                }}
              >
                Formularz kontaktowy
              </Typography>
              <Stack spacing={3}>
                <TextField
                  label="Imię i nazwisko *"
                  fullWidth
                />
                <TextField
                  label="Email *"
                  type="email"
                  fullWidth
                />
                <TextField
                  label="Telefon *"
                  fullWidth
                />
                <TextField
                  select
                  fullWidth
                  label="Interesuje mnie"
                  defaultValue=""
                >
                  <MenuItem value="">
                    Wybierz opcję
                  </MenuItem>
                  <MenuItem value="premium">
                    Sendom Premium
                  </MenuItem>
                  <MenuItem value="comfort">
                    Sendom Comfort
                  </MenuItem>
                  <MenuItem value="inne">
                    Inne pytanie
                  </MenuItem>
                </TextField>
                <TextField
                  label="Wiadomość"
                  multiline
                  rows={4}
                  placeholder="Opisz swoje potrzeby i preferencje..."
                />
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                  }}
                >
                  Wyślij zapytanie
                </Button>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="center"
                >
                  * Pola wymagane. Dane
                  niezbędne do kontaktu
                  zwrotnego.
                </Typography>
              </Stack>
            </Paper>
            </AnimatedSection>
          </Grid> */}
        </Grid>
      </Container>
    </Box>
  );
};
