import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon
} from '@mui/icons-material';
import { supabase } from '@/lib/supabase';

interface ImageUploadProps {
  primaryImage?: string | null;
  galleryImages?: string[];
  onPrimaryImageChange: (imageUrl: string | null) => void;
  onGalleryImagesChange: (images: string[]) => void;
  propertyId?: string; // For organizing uploads
}

export default function ImageUpload({
  primaryImage,
  galleryImages = [],
  onPrimaryImageChange,
  onGalleryImagesChange,
  propertyId
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      setError(null);
      
      // Create a unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${propertyId || 'temp'}_${Date.now()}.${fileExt}`;
      const filePath = `properties/${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('property-images')
        .upload(filePath, file);

      if (error) throw error;

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('property-images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      console.error('Error uploading image:', err);
      setError('Nie udało się przesłać zdjęcia');
      return null;
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>, isPrimary: boolean = false) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    
    try {
      if (isPrimary) {
        // Upload single primary image
        const file = files[0];
        const imageUrl = await uploadImage(file);
        if (imageUrl) {
          onPrimaryImageChange(imageUrl);
        }
      } else {
        // Upload multiple gallery images
        const uploadPromises = Array.from(files).map(file => uploadImage(file));
        const uploadedUrls = await Promise.all(uploadPromises);
        const validUrls = uploadedUrls.filter(url => url !== null) as string[];
        
        if (validUrls.length > 0) {
          onGalleryImagesChange([...galleryImages, ...validUrls]);
        }
      }
    } catch (err) {
      console.error('Error handling file upload:', err);
      setError('Wystąpił błąd podczas przesyłania plików');
    } finally {
      setUploading(false);
      // Reset the input
      event.target.value = '';
    }
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = galleryImages.filter((_, i) => i !== index);
    onGalleryImagesChange(newGallery);
  };

  const setPrimaryFromGallery = (imageUrl: string, index: number) => {
    // Remove from gallery and set as primary
    const newGallery = galleryImages.filter((_, i) => i !== index);
    if (primaryImage) {
      // Add current primary to gallery
      newGallery.unshift(primaryImage);
    }
    onPrimaryImageChange(imageUrl);
    onGalleryImagesChange(newGallery);
  };

  const getImagePreviewUrl = (imageUrl: string) => {
    // If it's already a full URL, return as is
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    // Otherwise, construct the Supabase URL
    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/property-images/${imageUrl}`;
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Primary Image Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Zdjęcie główne
        </Typography>
        
        {primaryImage ? (
          <Card sx={{ maxWidth: 300 }}>
            <CardMedia
              component="img"
              height="200"
              image={getImagePreviewUrl(primaryImage)}
              alt="Zdjęcie główne"
            />
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Zdjęcie główne
                </Typography>
                <IconButton
                  onClick={() => onPrimaryImageChange(null)}
                  color="error"
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Box sx={{ mb: 2 }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="primary-image-upload"
              type="file"
              onChange={(e) => handleFileSelect(e, true)}
              disabled={uploading}
            />
            <label htmlFor="primary-image-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={uploading ? <CircularProgress size={20} /> : <UploadIcon />}
                disabled={uploading}
                sx={{ minHeight: 100, minWidth: 200, flexDirection: 'column' }}
              >
                {uploading ? 'Przesyłanie...' : 'Dodaj zdjęcie główne'}
              </Button>
            </label>
          </Box>
        )}
      </Box>

      {/* Gallery Section */}
      <Box>
        <Typography variant="h6" gutterBottom>
          Galeria zdjęć
        </Typography>
        
        <Grid container spacing={2}>
          {galleryImages.map((imageUrl, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Card>
                <CardMedia
                  component="img"
                  height="150"
                  image={getImagePreviewUrl(imageUrl)}
                  alt={`Zdjęcie ${index + 1}`}
                />
                <CardContent sx={{ p: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <IconButton
                      onClick={() => setPrimaryFromGallery(imageUrl, index)}
                      size="small"
                      title="Ustaw jako główne"
                    >
                      <StarBorderIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => removeGalleryImage(index)}
                      color="error"
                      size="small"
                      title="Usuń"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
          
          {/* Add more images button */}
          <Grid item xs={6} sm={4} md={3}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="gallery-images-upload"
              type="file"
              multiple
              onChange={(e) => handleFileSelect(e, false)}
              disabled={uploading}
            />
            <label htmlFor="gallery-images-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={uploading ? <CircularProgress size={20} /> : <UploadIcon />}
                disabled={uploading}
                sx={{ 
                  height: 150, 
                  width: '100%',
                  flexDirection: 'column',
                  minHeight: 150
                }}
              >
                {uploading ? 'Przesyłanie...' : 'Dodaj zdjęcia'}
              </Button>
            </label>
          </Grid>
        </Grid>
        
        {galleryImages.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Brak zdjęć w galerii. Kliknij "Dodaj zdjęcia" aby przesłać pliki.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
