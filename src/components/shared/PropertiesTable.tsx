import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography
} from '@mui/material';
import { History as HistoryIcon } from '@mui/icons-material';
import Link from 'next/link';
import { Property } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import StatusChip from '@/components/shared/StatusChip';

interface PropertiesTableProps {
  properties: Property[];
  detailLinkPrefix?: string; // e.g., "/properties" or "/admin/properties"
}

const PropertiesTable: React.FC<PropertiesTableProps> = ({ 
  properties, 
  detailLinkPrefix = "/properties" 
}) => {
  return (
    <TableContainer component={Paper} sx={{ 
      borderRadius: 2,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Nieruchomość</strong></TableCell>
            <TableCell><strong>Typ</strong></TableCell>
            <TableCell><strong>Powierzchnia</strong></TableCell>
            <TableCell><strong>Cena za m²</strong></TableCell>
            <TableCell><strong>Cena całkowita (brutto)</strong></TableCell>
            <TableCell><strong>Status</strong></TableCell>
            <TableCell><strong>Ostatnia aktualizacja</strong></TableCell>
            <TableCell><strong>Akcje</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id}>
              <TableCell>
                <Typography variant="body2" fontWeight="bold">
                  {property.name || property.identifier}
                </Typography>
                {property.name && property.identifier !== property.name && (
                  <Typography variant="caption" color="text.secondary">
                    ID: {property.identifier}
                  </Typography>
                )}
              </TableCell>
              <TableCell>{property.type}</TableCell>
              <TableCell>{property.floor_area} m²</TableCell>
              <TableCell>{formatCurrency(property.price_per_sqm)}/m²</TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight="bold">
                  {formatCurrency(property.price_total)}
                </Typography>
                {property.additional_costs && property.additional_costs.length > 0 && (
                  <Typography variant="caption" color="text.secondary" display="block">
                    + dodatkowe koszty
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                <StatusChip status={property.status} />
              </TableCell>
              <TableCell>{formatDate(property.updated_at)}</TableCell>
              <TableCell>
                <Button
                  component={Link}
                  href={`${detailLinkPrefix}/${property.id}`}
                  size="small"
                  startIcon={<HistoryIcon />}
                  variant="contained"
                  sx={{ 
                    borderRadius: 1,
                    textTransform: 'none',
                    fontWeight: 600
                  }}
                >
                  Szczegóły
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PropertiesTable;
