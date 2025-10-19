'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogContent,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  LocationOn as LocationIcon,
  Home as HomeIcon,
  Apartment as ApartmentIcon,
  Business as BusinessIcon,
  TrendingUp as TrendingIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Euro as EuroIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { Property, Investment } from '@/types';
import { formatCurrency, formatDate, getSupabaseImageUrl } from '@/lib/utils';
import { StatusChip } from '@/components/ui/StatusChip';
import PropertyPriceHistory from '@/components/properties/PropertyPriceHistory';
import ContactForm from '@/components/forms/ContactForm';
import * as PropertyOptions from '@/config/propertyOptions';

// Helper function to translate option values to Polish labels
const getOptionLabel = (value: string, optionsList: { value: string; label: string }[]) => {
  const option = optionsList.find(opt => opt.value === value);
  return option ? option.label : value;
};

// Helper function to translate array of values to Polish labels
const getMultipleOptionsLabel = (values: string[], optionsList: { value: string; label: string }[]) => {
  return values.map(value => getOptionLabel(value, optionsList)).join(', ');
};

interface PropertyDetailsClientProps {
  property: Property;
  investment: Investment | null;
  additionalCosts: any[];
}

export default function PropertyDetailsClient({ 
  property, 
  investment, 
  additionalCosts 
}: PropertyDetailsClientProps) {
  const router = useRouter();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const getPropertyIcon = (type: string) => {
    switch (type) {
      case 'mieszkanie': return <ApartmentIcon />;
      case 'dom': return <HomeIcon />;
      default: return <BusinessIcon />;
    }
  };

  // Get all images for gallery
  const getAllImages = () => {
    const images = [];
    try {
      if (property?.primary_image) {
        images.push(property.primary_image);
      }
      if (property?.gallery_images && Array.isArray(property.gallery_images)) {
        images.push(...property.gallery_images);
      }
      return images;
    } catch (error) {
      console.error('Error getting images:', error);
      return [];
    }
  };

  const allImages = getAllImages();

  const handlePrevImage = () => {
    if (allImages.length === 0) return;
    setSelectedImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (allImages.length === 0) return;
    setSelectedImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.error('Image failed to load:', event.currentTarget.src);
    // You could set a placeholder image here
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <IconButton onClick={() => router.push('/properties')}>
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            {property.name}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {property.identifier}
          </Typography>
        </Box>
        <StatusChip status={property.status} />
      </Box>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} lg={8}>
          {/* Property Images Gallery */}
          {allImages.length > 0 && (
            <Card sx={{ mb: 3 }}>
              {/* Main Image */}
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="img"
                  src={getSupabaseImageUrl(allImages[selectedImageIndex])}
                  alt={`${property.name} - zdjęcie ${selectedImageIndex + 1}`}
                  onError={handleImageError}
                  sx={{
                    width: '100%',
                    height: 400,
                    objectFit: 'cover',
                    borderRadius: '4px 4px 0 0',
                    cursor: 'pointer',
                  }}
                  onClick={() => setGalleryOpen(true)}
                />
                
                {/* Navigation arrows */}
                {allImages.length > 1 && (
                  <>
                    <IconButton
                      sx={{
                        position: 'absolute',
                        left: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                      }}
                      onClick={handlePrevImage}
                    >
                      <ChevronLeftIcon />
                    </IconButton>
                    <IconButton
                      sx={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                      }}
                      onClick={handleNextImage}
                    >
                      <ChevronRightIcon />
                    </IconButton>
                  </>
                )}

                {/* Image counter */}
                {allImages.length > 1 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      color: 'white',
                      px: 2,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: '0.875rem',
                    }}
                  >
                    {selectedImageIndex + 1} / {allImages.length}
                  </Box>
                )}
              </Box>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <Box sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 1 }}>
                    {allImages.map((image, index) => (
                      <Box
                        key={index}
                        component="img"
                        src={getSupabaseImageUrl(image)}
                        alt={`${property.name} - miniatura ${index + 1}`}
                        onError={handleImageError}
                        sx={{
                          width: 80,
                          height: 60,
                          objectFit: 'cover',
                          borderRadius: 1,
                          cursor: 'pointer',
                          border: selectedImageIndex === index ? '2px solid' : '2px solid transparent',
                          borderColor: selectedImageIndex === index ? 'primary.main' : 'transparent',
                          flexShrink: 0,
                          transition: 'border-color 0.2s',
                          '&:hover': {
                            opacity: 0.8,
                          },
                        }}
                        onClick={() => setSelectedImageIndex(index)}
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </Card>
          )}

          {/* Information Boxes Grid - Now under the image */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {/* Price Info */}
            <Grid item xs={12} md={12}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <TrendingIcon sx={{ mr: 1 }} />
                    Cena
                  </Typography>
                  <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                    {formatCurrency(property.price_total)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {formatCurrency(property.price_per_sqm)}/m²
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    (z VAT)
                  </Typography>
                
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Powierzchnia:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {property.floor_area} m²
                    </Typography>
                  </Box>
                  {property.rooms && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Liczba pokoi:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.rooms}
                      </Typography>
                    </Box>
                  )}
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2 }}>
                    Ostatnia aktualizacja cen: {formatDate(property.updated_at)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Property Details */}
            <Grid item xs={12} md={12}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Szczegóły nieruchomości
                  </Typography>
                  
                  {/* Basic Information */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Typ:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {property.type}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Rynek:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {getOptionLabel(property.market, PropertyOptions.MARKET_OPTIONS)}
                    </Typography>
                  </Box>

                  {property.rental !== undefined && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Najem:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.rental ? 'Tak' : 'Nie'}
                      </Typography>
                    </Box>
                  )}

                  {/* Building Information */}
                  {property.type_of_building && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Typ budynku:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.type_of_building, PropertyOptions.TYPE_OF_BUILDING_OPTIONS)}
                      </Typography>
                    </Box>
                  )}
                  
                  {property.construction_year && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Rok budowy:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.construction_year}
                      </Typography>
                    </Box>
                  )}
                  
                  {property.floor !== undefined && property.floor !== null && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Piętro:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.floor}
                        {property.total_floors && ` / ${property.total_floors}`}
                      </Typography>
                    </Box>
                  )}

                  {property.building_material && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Materiał budynku:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.building_material, PropertyOptions.BUILDING_MATERIAL_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.heating_type && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Ogrzewanie:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.heating_type, PropertyOptions.HEATING_TYPE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.windows_type && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Okna:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.windows_type, PropertyOptions.WINDOWS_TYPE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.roof_type && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Dach:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.roof_type, PropertyOptions.ROOF_TYPE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {/* Land Information (for houses) */}
                  {property.type_of_land && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Typ działki:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.type_of_land, PropertyOptions.TYPE_OF_LAND_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.dimensions && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Wymiary działki:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.dimensions}
                      </Typography>
                    </Box>
                  )}

                  {property.fencing !== undefined && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Ogrodzenie:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.fencing ? 'Tak' : 'Nie'}
                      </Typography>
                    </Box>
                  )}

                  {property.place_of_land && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Położenie działki:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.place_of_land}
                      </Typography>
                    </Box>
                  )}

                  {/* Financial Details */}
                  {property.standard_of_finish && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Standard wykończenia:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.standard_of_finish, PropertyOptions.STANDARD_OF_FINISH_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.maintenance_fee && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Czynsz administracyjny:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.maintenance_fee} {property.maintenance_fee_currency || 'PLN'}
                      </Typography>
                    </Box>
                  )}

                  {property.form_of_ownership && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Forma własności:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.form_of_ownership, PropertyOptions.FORM_OF_OWNERSHIP_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {/* Certificates and Legal */}
                  {property.energy_certificate && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Certyfikat energetyczny:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.energy_certificate}
                      </Typography>
                    </Box>
                  )}

                  {property.seller_type && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Typ sprzedającego:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {getOptionLabel(property.seller_type, PropertyOptions.SELLER_TYPE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.land_development_plan && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Plan zagospodarowania:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.land_development_plan}
                      </Typography>
                    </Box>
                  )}

                  {/* Availability */}
                  {property.available_from && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Dostępne od:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {formatDate(property.available_from)}
                      </Typography>
                    </Box>
                  )}

                  {property.remote_selling !== undefined && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Sprzedaż zdalna:</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {property.remote_selling ? 'Dostępna' : 'Niedostępna'}
                      </Typography>
                    </Box>
                  )}

                  {/* Media and Features Lists */}
                  {property.available_media && property.available_media.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Dostępne media:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.available_media, PropertyOptions.AVAILABLE_MEDIA_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.available_agd && property.available_agd.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Wyposażenie AGD:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.available_agd, PropertyOptions.AVAILABLE_AGD_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.available_security && property.available_security.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Zabezpieczenia:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.available_security, PropertyOptions.AVAILABLE_SECURITY_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.available_intended_use && property.available_intended_use.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Przeznaczenie:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.available_intended_use, PropertyOptions.AVAILABLE_INTENDED_USE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.available_type_of_entrance && property.available_type_of_entrance.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Typ wejścia:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.available_type_of_entrance, PropertyOptions.AVAILABLE_TYPE_OF_ENTRANCE_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {property.additional_features && property.additional_features.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Dodatkowe cechy:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getMultipleOptionsLabel(property.additional_features, PropertyOptions.ADDITIONAL_FEATURES_OPTIONS)}
                      </Typography>
                    </Box>
                  )}

                  {/* Virtual Links */}
                  {(property.video_url || property.virtual_tour_url) && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Materiały multimedialne:
                      </Typography>
                      {property.video_url && (
                        <Box sx={{ mb: 1 }}>
                          <Typography variant="body2" component="a" href={property.video_url} target="_blank" rel="noopener noreferrer" sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                            📹 Wideo prezentacyjne
                          </Typography>
                        </Box>
                      )}
                      {property.virtual_tour_url && (
                        <Box>
                          <Typography variant="body2" component="a" href={property.virtual_tour_url} target="_blank" rel="noopener noreferrer" sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                            🏠 Wirtualny spacer
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Location */}
            <Grid item xs={12} md={12}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <LocationIcon sx={{ mr: 1 }} />
                    Lokalizacja
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {property.street} {property.house_number}
                    {property.flat_number && `/${property.flat_number}`}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {property.postal_code} {property.city}
                  </Typography>
                  {property.district && (
                    <Typography variant="body2" color="text.secondary">
                      {property.district}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Additional Costs */}
            {additionalCosts.length > 0 && (
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                      <EuroIcon sx={{ mr: 1 }} />
                      Dodatkowe koszty
                    </Typography>
                    <List dense>
                      {additionalCosts.map((cost, index) => (
                        <ListItem key={index} sx={{ px: 0 }}>
                          <ListItemText
                            primary={cost.name}
                            secondary={`${formatCurrency(cost.price)} (z VAT)`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            )}
          </Grid>

          {/* Image Gallery Modal */}
          <Dialog
            open={galleryOpen}
            onClose={() => setGalleryOpen(false)}
            maxWidth="lg"
            fullWidth
            PaperProps={{
              sx: { backgroundColor: 'rgba(0,0,0,0.9)' }
            }}
          >
            <DialogContent sx={{ p: 0, position: 'relative' }}>
              <IconButton
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: 'white',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  zIndex: 1,
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                }}
                onClick={() => setGalleryOpen(false)}
              >
                <CloseIcon />
              </IconButton>
              
              {allImages.length > 0 && (
                <Box sx={{ position: 'relative' }}>
                  <Box
                    component="img"
                    src={getSupabaseImageUrl(allImages[selectedImageIndex])}
                    alt={`${property?.name} - zdjęcie ${selectedImageIndex + 1}`}
                    onError={handleImageError}
                    sx={{
                      width: '100%',
                      maxHeight: '80vh',
                      objectFit: 'contain',
                    }}
                  />
                  
                  {allImages.length > 1 && (
                    <>
                      <IconButton
                        sx={{
                          position: 'absolute',
                          left: 16,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          color: 'white',
                          '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                        }}
                        onClick={handlePrevImage}
                      >
                        <ChevronLeftIcon />
                      </IconButton>
                      <IconButton
                        sx={{
                          position: 'absolute',
                          right: 16,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          color: 'white',
                          '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                        }}
                        onClick={handleNextImage}
                      >
                        <ChevronRightIcon />
                      </IconButton>
                    </>
                  )}
                </Box>
              )}
            </DialogContent>
          </Dialog>

          {/* Description */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                {getPropertyIcon(property.type)}
                <Box sx={{ ml: 1 }}>Opis nieruchomości</Box>
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                {property.description || 'Brak opisu'}
              </Typography>
            </CardContent>
          </Card>

          {/* Investment Info */}
          {investment && (
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Informacje o inwestorze i inwestycji
                </Typography>
                <Typography variant="h6" color="primary" sx={{ mb: 1 }}>
                  {investment.name}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {investment.description}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <LocationIcon sx={{ mr: 1, fontSize: 20, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {investment.sales_office_address}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          )}

          {/* Price History */}
          <PropertyPriceHistory propertyId={property.id} />
        </Grid>

        {/* Sticky Contact Form Sidebar */}
        <Grid item xs={12} lg={4}>
          <ContactForm property={property} investment={investment} />
        </Grid>
      </Grid>
    </Container>
  );
}
