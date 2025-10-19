"use client";
import { Box, Container, Typography, Grid, Stack, useTheme } from "@mui/material";

interface DeveloperInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
}

interface FooterSectionProps {
  developerInfo: DeveloperInfo;
}

export const FooterSection = ({ developerInfo }: FooterSectionProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: 6,
        bgcolor: theme.palette.grey[900],
        color: "white",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          <Grid item xs={12} md={5}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, mb: 1, color: "white" }}
            >
              {developerInfo.name}
            </Typography>
            <Typography
              variant="body1"
              sx={{ opacity: 0.8, mb: 2 }}
            >
              {developerInfo.description}
            </Typography>
            <Typography
              variant="body2"
              sx={{ opacity: 0.6 }}
            >
              © {new Date().getFullYear()}{" "}
              {developerInfo.legalName}.
              Wszelkie prawa zastrzeżone.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, mb: 1, color: "white" }}
            >
              Kontakt
            </Typography>
            <Stack spacing={0.5}>
              <Typography
                variant="body2"
                sx={{ opacity: 0.85 }}
              >
                {developerInfo.address}
              </Typography>
              <Typography
                variant="body2"
                sx={{ opacity: 0.85 }}
              >
                tel. {developerInfo.phone}
              </Typography>
              <Typography
                variant="body2"
                sx={{ opacity: 0.85 }}
              >
                {developerInfo.email}
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, mb: 1, color: "white" }}
            >
              Zgodność prawna
            </Typography>
            <Typography
              variant="body2"
              sx={{
                opacity: 0.8,
                lineHeight: 1.6,
              }}
            >
              Strona spełnia wymogi ustawy o
              jawności cen deweloperów
              (11.07.2025). Wszystkie ceny są
              brutto (z VAT). Historia cen
              dostępna przy ofertach.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
