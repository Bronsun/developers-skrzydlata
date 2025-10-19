"use client";
import { Box, Container, Card } from "@mui/material";
import Image from "next/image";
import img8 from "@/assets/5DM47131a.jpg";
import { AnimatedSection } from "./AnimatedSection";

export const InvestmentImageSection = () => {
  return (
    <Box  sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <AnimatedSection direction="left">
          <Card
            sx={{
              overflow: "hidden",
              borderRadius: 3,
              height: { xs: 320, md: 520 },
              width: "100%",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
              }}
            >
              <Image
                src={img8}
                alt="Główne zdjęcie inwestycji"
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Card>
        </AnimatedSection>
      </Container>
    </Box>
  );
};
