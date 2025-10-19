import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from '@mui/material';
import { History as HistoryIcon } from '@mui/icons-material';
import { db } from '@/lib/supabase';
import { formatCurrency, formatDate } from '@/lib/utils';

interface PropertyPriceHistoryProps {
  propertyId: string;
}

interface PriceHistoryEntry {
  id: string;
  change_date: string;
  old_price_total: number;
  new_price_total: number;
  old_price_per_sqm: number;
  new_price_per_sqm: number;
}

const PropertyPriceHistory: React.FC<PropertyPriceHistoryProps> = ({ propertyId }) => {
  const [priceHistory, setPriceHistory] = useState<PriceHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPriceHistory();
  }, [propertyId]);

  const loadPriceHistory = async () => {
    try {
      const historyData = await db.getPropertyPriceHistory(propertyId);
      setPriceHistory(historyData);
    } catch (error) {
      console.error('Error loading price history:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Typography>Ładowanie historii cen...</Typography>
        </CardContent>
      </Card>
    );
  }

  if (priceHistory.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <HistoryIcon sx={{ mr: 1 }} />
            Historia zmian cen
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Brak zmian cen dla tej nieruchomości.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
          <HistoryIcon sx={{ mr: 1 }} />
          Historia zmian cen
        </Typography>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Data zmiany</TableCell>
                <TableCell align="right">Poprzednia cena</TableCell>
                <TableCell align="right">Nowa cena</TableCell>
                <TableCell align="right">Zmiana</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {priceHistory.map((entry) => {
                const priceDiff = entry.new_price_total - entry.old_price_total;
                const priceChange = priceDiff > 0 ? 'increase' : priceDiff < 0 ? 'decrease' : 'same';
                
                return (
                  <TableRow key={entry.id}>
                    <TableCell>
                      {formatDate(entry.change_date)}
                    </TableCell>
                    <TableCell align="right">
                      {formatCurrency(entry.old_price_total)}
                    </TableCell>
                    <TableCell align="right">
                      {formatCurrency(entry.new_price_total)}
                    </TableCell>
                    <TableCell align="right">
                      <Box
                        component="span"
                        sx={{
                          color: priceChange === 'increase' ? 'success.main' : 
                                 priceChange === 'decrease' ? 'error.main' : 'text.secondary',
                          fontWeight: 600,
                        }}
                      >
                        {priceDiff > 0 ? '+' : ''}{formatCurrency(priceDiff)}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default PropertyPriceHistory;