import { Grid, Card, CardContent, CardActions, Box, Typography, Button, Divider } from '@mui/material';
import { Apartment as ApartmentIcon, Home as HomeIcon, Business as BusinessIcon, LocationOn as LocationIcon, TrendingUp as TrendingIcon } from '@mui/icons-material';
import Link from 'next/link';
import React from 'react';
import { Property, Investment } from '@/types';
import { formatCurrency, formatDate, getSupabaseImageUrl } from '@/lib/utils';
import { generatePropertySlug } from '@/utils/slugs';

interface PropertyGridProps {
  filteredProperties: Property[];
  investments: Investment[];
  getStatusChip: (status: Property['status']) => React.ReactNode;
  clearFilters: () => void;
  onProjectClick?: (projectId: string) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({ filteredProperties, investments, getStatusChip, clearFilters, onProjectClick }) => {

  if (filteredProperties.length === 0) {
    return (
      <Card
        sx={{
          textAlign: 'center',
          py: 8,
          px: 4,
          borderRadius: 2,
          backgroundColor: 'grey.50',
          border: '2px dashed',
          borderColor: 'grey.300',
        }}
      >
        <CardContent>
          <HomeIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'text.primary' }}>
            Nie znaleziono nieruchomości
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}
          >
            Spróbuj zmienić kryteria wyszukiwania lub filtry, aby znaleźć nieruchomości.
          </Typography>
          <Button
            variant="contained"
            onClick={clearFilters}
            sx={{ borderRadius: 1, textTransform: 'none', fontWeight: 600, py: 1.2, px: 3 }}
          >
            Wyczyść wszystkie filtry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Grid container spacing={4}>
      {filteredProperties.map((property) => {
        const Investment = investments.find(p => p.id === property.investment_id);
        const typeIcon = property.type === 'mieszkanie' ? ApartmentIcon : 
                        property.type === 'dom' ? HomeIcon : BusinessIcon;
        
        return (
          <Grid item xs={12} sm={6} lg={4} key={property.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                },
              }}
            >
              {/* property Image */}
              <Box
                sx={{
                  height: 160,
                  backgroundColor: 'grey.200',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {property.primary_image ? (
                  <Box
                    component="img"
                    src={getSupabaseImageUrl(property.primary_image)}
                    alt={`Zdjęcie ${property.identifier}`}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    onError={(e) => {
                      // Fallback to gradient background if image fails to load
                      const target = e.target as HTMLElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.style.backgroundImage = '#232323ff';
                        // Show the apartment icon as fallback
                        const icon = parent.querySelector('.fallback-icon');
                        if (icon) {
                          (icon as HTMLElement).style.display = 'block';
                        }
                      }
                    }}
                  />
                ) : (
                  // Fallback gradient background when no image
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      backgroundImage: '#1f1f1fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ApartmentIcon sx={{ fontSize: 50, color: 'white', opacity: 0.8 }} />
                  </Box>
                )}
                {/* Fallback icon for failed image loads */}
                <ApartmentIcon 
                  className="fallback-icon"
                  sx={{ 
                    fontSize: 50, 
                    color: 'white', 
                    opacity: 0.8,
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'none'
                  }} 
                />
                {/* Status Badge */}
                <Box sx={{ position: 'absolute', top: 12, right: 12 }}>{getStatusChip(property.status)}</Box>
              </Box>
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 2, fontSize: '1rem' }}>
                  {property.name || property.identifier}
                </Typography>
                {property.name && property.identifier !== property.name && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    ID: {property.identifier}
                  </Typography>
                )}
                {property.investment && (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <BusinessIcon sx={{ mr: 1, color: 'primary.main', fontSize: 18 }} />
                      <Typography
                        variant="body2"
                        color="secondary"
                        sx={{ cursor: 'pointer', textDecoration: 'underline', fontWeight: 600 }}
                        onClick={() => {
                          if (typeof onProjectClick === 'function' && property.investment) onProjectClick(property.investment.id);
                        }}
                        tabIndex={0}
                        role="button"
                        onKeyDown={e => {
                          if (e.key === 'Enter' && typeof onProjectClick === 'function' && property.investment) onProjectClick(property.investment.id);
                        }}
                        aria-label={`Pokaż wszystkie nieruchomości z inwestycji ${property.investment.name}`}
                      >
                        {property.investment.name}
                      </Typography>
                    </Box>
                  </>
                )}
                {/* Show location if available */}
                {(property.city || property.district) && (
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationIcon sx={{ mr: 1, color: 'primary.main', fontSize: 18 }} />
                    <Typography variant="body2" color="text.secondary">
                      {[property.district, property.city].filter(Boolean).join(', ')}
                    </Typography>
                  </Box>
                )}
                <Divider sx={{ my: 2 }} />
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Typ:</strong> {property.type} 
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Powierzchnia:</strong> {property.floor_area} m²
                  </Typography>
                  
                  
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    <strong>Cena za m²:</strong> {formatCurrency(property.price_per_sqm)}/m²
                  </Typography>
                  <Typography variant="h6" color="success.main" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', fontSize: '1.25rem' }}>
                    {formatCurrency(property.price_total)}
                  </Typography>
                </Box>
                
                <Typography variant="caption" color="text.secondary" display="block">
                  Ostatnia aktualizacja: {formatDate(property.updated_at)}
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 3, pt: 0 }}>
                <Button
                  component={Link}
                  href={`/properties/${property.slug || generatePropertySlug(property.name, property.identifier)}`}
                  variant="contained"
                  size="medium"
                  fullWidth
                  sx={{ borderRadius: 1, textTransform: 'none', fontWeight: 600, py: 1.2 }}
                >
                  Szczegóły
                </Button>
              </CardActions>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default PropertyGrid;
