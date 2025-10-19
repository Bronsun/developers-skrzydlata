import React from 'react';
import { Card, CardContent, Typography, Grid, TextField, Button, Box, CircularProgress } from '@mui/material';
import { Save as SaveIcon } from '@mui/icons-material';

interface InvestmentFormTabProps {
  investmentForm: {
    name: string;
    description: string;
    sales_office_address: string;
    prospectus_url: string;
    sales_start_date: string;
    sales_end_date: string;
  };
  onChange: (field: string, value: string) => void;
  onSave: () => void;
  disabled: boolean;
  loading?: boolean;
  validationErrors?: { [key: string]: string };
}

const InvestmentFormTab: React.FC<InvestmentFormTabProps> = ({ 
  investmentForm, 
  onChange, 
  onSave, 
  disabled, 
  loading = false,
  validationErrors = {}
}) => (
  <Card>
    <CardContent>
      <Typography variant="h6" sx={{ mb: 3 }}>Szczegóły inwestycji</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            name="name"
            label="Nazwa inwestycji"
            value={investmentForm.name}
            onChange={e => onChange('name', e.target.value)}
            required
            error={!!validationErrors.name}
            helperText={validationErrors.name || "Nazwa inwestycji widoczna na stronie publicznej"}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            name="description"
            label="Opis"
            value={investmentForm.description}
            onChange={e => onChange('description', e.target.value)}
            multiline
            rows={3}
            error={!!validationErrors.description}
            helperText={validationErrors.description || "Opcjonalny opis inwestycji"}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            name="sales_office_address"
            label="Adres biura sprzedaży"
            value={investmentForm.sales_office_address}
            onChange={e => onChange('sales_office_address', e.target.value)}
            multiline
            rows={2}
            required
            error={!!validationErrors.sales_office_address}
            helperText={validationErrors.sales_office_address || "Adres biura sprzedaży dla tej inwestycji"}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            name="prospectus_url"
            label="Link do prospektu PDF"
            value={investmentForm.prospectus_url}
            onChange={e => onChange('prospectus_url', e.target.value)}
            placeholder="https://example.com/prospekt.pdf"
            error={!!validationErrors.prospectus_url}
            helperText={validationErrors.prospectus_url || "Link do pliku PDF z prospektem inwestycji (opcjonalnie)"}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            name="sales_start_date"
            label="Data rozpoczęcia sprzedaży"
            type="date"
            value={investmentForm.sales_start_date}
            onChange={e => onChange('sales_start_date', e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
            error={!!validationErrors.sales_start_date}
            helperText={validationErrors.sales_start_date}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            name="sales_end_date"
            label="Data zakończenia sprzedaży"
            type="date"
            value={investmentForm.sales_end_date}
            onChange={e => onChange('sales_end_date', e.target.value)}
            InputLabelProps={{ shrink: true }}
            error={!!validationErrors.sales_end_date}
            helperText={validationErrors.sales_end_date || "Pozostaw puste jeśli sprzedaż jest aktywna"}
          />
        </Grid>
        <Grid item xs={12}>
          <Box sx={{ pt: 2 }}>
            <Button
              variant="contained"
              startIcon={loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : <SaveIcon />}
              onClick={onSave}
              disabled={disabled || loading}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 200
              }}
            >
              {loading ? 'Zapisywanie...' : 'Zapisz szczegóły inwestycji'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </CardContent>
  </Card>
);

export default InvestmentFormTab;
