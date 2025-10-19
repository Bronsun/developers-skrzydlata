"use client";
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Stack,
  useTheme,
  Chip
} from "@mui/material";
import { Home, ArrowForward } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "./AnimatedSection";
import img1 from "@/assets/Mieszkanie92,13m.jpg";
import img2 from "@/assets/Mieszkanie95.jpg";

export const AvailableHousesSection = () => {
  const theme = useTheme();

  // Statyczne dane dla dwóch mieszkań
  const apartments = [
    {
      id: "KEQ-665",
      name: "Nowe mieszkanie Bałuty 2",
      address: "ul. Skrzydlata 27",
      district: "Bałuty",
      city: "Łódź",
      type: "mieszkanie",
      floor_area: 92,
      price_per_sqm: 11848,
      price_total: 1090000,
      status: "available",
      image: img1,
      slug: "nowe-mieszkanie-baluty-2-ul-skrzydlata-27-keq-665",
      updated: "18.10.2025"
    },
    {
      id: "NFJ-524",
      name: "Nowe mieszkanie Bałuty",
      address: "ul. Skrzydlata 27",
      district: "Bałuty",
      city: "Łódź",
      type: "mieszkanie",
      floor_area: 95,
      price_per_sqm: 10505,
      price_total: 998000,
      status: "available",
      image: img2,
      slug: "nowe-mieszkanie-baluty-ul-skrzydlata-27-nfj-524",
      updated: "18.10.2025"
    }
  ];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("pl-PL", {
      style: "currency",
      currency: "PLN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <Box id="dostepne-domy" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <AnimatedSection>
          <Box
            sx={{ textAlign: "center", mb: 6 }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: theme.palette.primary.main,
              }}
            >
              Sprawdź dostępne apartamenty
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
            >
              Wybierz swój wymarzony apartament w prestiżowej lokalizacji
            </Typography>
          </Box>
        </AnimatedSection>
        <Grid container spacing={4} justifyContent="center">
          {apartments.map((apartment, idx) => (
            <Grid
              item
              xs={12}
              md={6}
              key={apartment.id}
            >
              <AnimatedSection delay={idx * 0.1}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 8,
                    }
                  }}
                >
                  <Box sx={{ position: "relative" }}>
                    <Image
                      src={apartment.image}
                      alt={apartment.name}
                      style={{
                        width: "100%",
                        height: 300,
                        objectFit: "cover",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                      }}
                    >
                      <Chip 
                        label="Dostępna" 
                        color="success"
                        sx={{ fontWeight: 600 }}
                      />
                    </Box>
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                      }}
                    >
                      <Chip 
                        label={`ID: ${apartment.id}`}
                        sx={{ 
                          bgcolor: 'rgba(255,255,255,0.9)',
                          fontWeight: 600 
                        }}
                      />
                    </Box>
                  </Box>
                  
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 800, mb: 1 }}
                    >
                      {apartment.name}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {apartment.address}, {apartment.district}, {apartment.city}
                    </Typography>
                    
                    <Stack spacing={2} sx={{ mb: 3 }}>
                      <Stack
                        direction="row"
                        spacing={3}
                      >
                        <Stack
                          direction="row"
                          spacing={1}
                          alignItems="center"
                        >
                          <Home
                            sx={{
                              fontSize: 20,
                              color: theme.palette.primary.main,
                            }}
                          />
                          <Typography sx={{ fontWeight: 600 }}>
                            {apartment.type}
                          </Typography>
                        </Stack>
                        <Typography sx={{ fontWeight: 600 }}>
                          {apartment.floor_area} m²
                        </Typography>
                      </Stack>
                      
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                      >
                        Cena za m²: {formatPrice(apartment.price_per_sqm)}/m²
                      </Typography>
                    </Stack>
                    
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 800,
                        color: theme.palette.primary.main,
                        mb: 1
                      }}
                    >
                      {formatPrice(apartment.price_total)}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                    >
                      Ostatnia aktualizacja: {apartment.updated}
                    </Typography>
                  </CardContent>
                  
                  <Box sx={{ p: 2, pt: 0 }}>
                    <Button
                      component={Link}
                      href={`/properties/${apartment.slug}`}
                      variant="contained"
                      fullWidth
                      endIcon={<ArrowForward />}
                    >
                      Szczegóły oferty
                    </Button>
                  </Box>
                </Card>
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{ textAlign: "center", mt: 6 }}
        >
          <Button
            component={Link}
            href="/properties"
            variant="outlined"
            size="large"
            sx={{ px: 6 }}
          >
            Zobacz wszystkie oferty
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
