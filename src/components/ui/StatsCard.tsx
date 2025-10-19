import { Card, CardContent, Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, color = 'primary.main' }) => (
  <Card 
    sx={{ 
      cursor: 'default', // Usuń wskaźnik klikania
      '&:hover': {
        boxShadow: 1 // Usuń hover effect - pozostaw tylko subtelny cień
      }
    }}
  >
    <CardContent>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center', // Wycentruj poziomo
        textAlign: 'center' // Wycentruj tekst
      }}>
        <Box sx={{ mr: 2, color }}>{icon}</Box>
        <Box>
          <Typography 
            variant="h4" 
            sx={{ fontWeight: 'bold' }} // Pogrub wartość
          >
            {value}
          </Typography>
          <Typography 
            color="textSecondary"
            sx={{ fontWeight: 'medium' }} // Lekko pogrub tytuł
          >
            {title}
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);
