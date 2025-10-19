"use client";
import { Box, Container, Grid, Card, Typography } from "@mui/material";
import Image from "next/image";
import okolica1 from "@/assets/Okolica1.png";
import okolica2 from "@/assets/Okolica2.png";
import okolica3 from "@/assets/Okolica3.png";

export const SurroundingsImageSection = () => {
  const surroundingImages = [
    { img: okolica1, title: "Spokojna okolica" },
    { img: okolica2, title: "Szlaki piesze i rowerowe" },
    { img: okolica3, title: "Wyjątkowe tereny rekreacyjne" }
  ];

  return (
    <Box sx={{ py: 2, bgcolor: "background.default" }}>
      <Container maxWidth={false} disableGutters>
        <Grid container spacing={1}>
          {surroundingImages.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  position: "relative",
                  height: 320,
                  overflow: "hidden",
                  borderRadius: 0,
                  boxShadow: 0,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    "& .overlay": {
                      background: "linear-gradient(45deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)",
                    },
                    "& .title": {
                      transform: "translateY(-10px)",
                    }
                  }
                }}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  style={{
                    objectFit: "cover",
                  }}
                />
                <Box
                  className="overlay"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(45deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "flex-end",
                    p: 4,
                  }}
                >
                  <Typography
                    className="title"
                    variant="h5"
                    sx={{
                      color: "white",
                      fontWeight: 700,
                      textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
