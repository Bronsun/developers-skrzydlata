import { Container, Typography, Box, Button, Card, CardContent } from '@mui/material';
import { Home as HomeIcon, Search as SearchIcon } from '@mui/icons-material';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 4 }}>
      <Card sx={{ textAlign: 'center', py: 8, px: 4 }}>
        <CardContent>
          <SearchIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
            Nieruchomość nie znaleziona
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Przepraszamy, ale szukana nieruchomość nie istnieje lub została usunięta.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              href="/properties"
              variant="contained"
              startIcon={<SearchIcon />}
              sx={{ borderRadius: 1, textTransform: 'none', fontWeight: 600, py: 1.2, px: 3 }}
            >
              Przeglądaj wszystkie nieruchomości
            </Button>
            <Button
              component={Link}
              href="/"
              variant="outlined"
              startIcon={<HomeIcon />}
              sx={{ borderRadius: 1, textTransform: 'none', fontWeight: 600, py: 1.2, px: 3 }}
            >
              Strona główna
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
