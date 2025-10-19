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
  useTheme
} from "@mui/material";
import { Home, ArrowForward } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types";
import { StatusChip } from "@/components/ui/StatusChip";
import { AnimatedSection } from "./AnimatedSection";
import img1 from "@/assets/1Zdjecie.jpg";
import img2 from "@/assets/2Zdjecie.png";
import img3 from "@/assets/3Zdjecie.jpg";
import img4 from "@/assets/4Zdjecie.jpg";
import img5 from "@/assets/5Zdjecie.jpg";
import img6 from "@/assets/6Zdjecie.jpg";

interface AvailableHousesSectionProps {
  houseProperties: Property[];
  formatPrice: (price: number) => string;
}

export const AvailableHousesSection = ({ houseProperties, formatPrice }: AvailableHousesSectionProps) => {
  const theme = useTheme();
  
  const images = [img1, img2, img3, img4, img5, img6];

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
              Sprawdź dostępne domy
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
            >
              Wybierz swój wymarzony dom na
              kameralnym osiedlu
            </Typography>
          </Box>
        </AnimatedSection>
        <Grid container spacing={4}>
          {(houseProperties.length
            ? houseProperties
            : []
          ).map((property, idx) => (
            <Grid
              item
              xs={12}
              md={4}
              key={property.id}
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
                <Box
                  sx={{ position: "relative" }}
                >
                  {/* Prefer primary_image; fallback to gallery asset */}
                  {property.primary_image ? (
                    <CardMedia
                      component="img"
                      height="260"
                      image={
                        property.primary_image as any
                      }
                      alt={property.name}
                      sx={{
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <Image
                      src={
                        images[
                          idx % images.length
                        ]
                      }
                      alt={property.name}
                      style={{
                        width: "100%",
                        height: 260,
                        objectFit: "cover",
                      }}
                    />
                  )}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 16,
                      left: 16,
                    }}
                  >
                    <StatusChip
                      status={property.status}
                    />
                  </Box>
                </Box>
                <CardContent
                  sx={{ flexGrow: 1 }}
                >
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 800 }}
                  >
                    {property.name}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {(property as any).street &&
                    (property as any).city
                      ? `${
                          (property as any)
                            .street
                        }, ${
                          (property as any).city
                        }`
                      : "Siedlisko, ul. Akacjowa"}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={3}
                    sx={{ mb: 3 }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                    >
                      <Home
                        sx={{
                          fontSize: 20,
                          color:
                            theme.palette
                              .primary.main,
                        }}
                      />
                      <Typography
                        sx={{ fontWeight: 600 }}
                      >
                        {property.rooms} pok.
                      </Typography>
                    </Stack>
                    <Typography
                      sx={{ fontWeight: 600 }}
                    >
                      {property.floor_area} m²
                    </Typography>
                  </Stack>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color:
                        theme.palette.primary
                          .main,
                    }}
                  >
                    {formatPrice(
                      property.price_total
                    )}
                  </Typography>
                  <Typography color="text.secondary">
                    {formatPrice(
                      property.price_per_sqm
                    )}
                    /m² (z VAT)
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2, pt: 0 }}>
                  <Button
                    component={Link}
                    href={`/properties/${
                      (property as any).slug ||
                      property.id
                    }`}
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

          {!houseProperties.length && (
            // Fallback – pokaż 3 przykładowe karty
            <Grid item xs={12}>
              <Grid container spacing={4}>
                {[img2, img3, img4].map(
                  (img, i) => (
                    <Grid
                      item
                      xs={12}
                      md={4}
                      key={i}
                    >
                      <Card
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection:
                            "column",
                          overflow: "hidden",
                        }}
                      >
                        <Image
                          src={img}
                          alt={`Dom ${i + 1}`}
                          style={{
                            width: "100%",
                            height: 260,
                            objectFit: "cover",
                          }}
                        />
                        <CardContent>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 800,
                            }}
                          >
                            Dom {i + 1} –
                            Siedlisko
                          </Typography>
                          <Typography
                            color="text.secondary"
                            sx={{ mb: 2 }}
                          >
                            ul. Akacjowa,
                            Siedlisko
                          </Typography>
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 800,
                              color:
                                theme.palette
                                  .primary.main,
                            }}
                          >
                            899 000 zł
                          </Typography>
                          <Typography color="text.secondary">
                            Cena z działką i wyposażeniem (z VAT)
                          </Typography>
                        </CardContent>
                        <Box
                          sx={{ p: 2, pt: 0 }}
                        >
                          <Button
                            component={Link}
                            href="/properties"
                            variant="contained"
                            fullWidth
                            endIcon={
                              <ArrowForward />
                            }
                          >
                            Zobacz szczegóły
                          </Button>
                        </Box>
                      </Card>
                    </Grid>
                  )
                )}
              </Grid>
            </Grid>
          )}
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
