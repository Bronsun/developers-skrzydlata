export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string | Date): string => {
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const calculateTotalPrice = (
  basePrice: number,
  additionalCosts: { price: number }[]
): number => {
  return basePrice + additionalCosts.reduce((sum, cost) => sum + cost.price, 0);
};

/**
 * Constructs a full Supabase Storage URL from a relative image path
 * @param imagePath - Relative path like "properties/1753653645987_4352.jpg" or full URL
 * @returns Full Supabase Storage URL or undefined if no path provided
 */
export const getSupabaseImageUrl = (imagePath: string | null | undefined): string | undefined => {
  if (!imagePath) {
    console.warn('getSupabaseImageUrl: No image path provided');
    return undefined;
  }
  
  // If it's already a full URL, return as is
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Get Supabase URL from environment
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    console.error('getSupabaseImageUrl: NEXT_PUBLIC_SUPABASE_URL not found in environment variables');
    return `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5Ij5CcmFrIHpkasSTY2lhPC90ZXh0Pjwvc3ZnPg==`;
  }
  
  // Construct full Supabase Storage URL
  const fullUrl = `${supabaseUrl}/storage/v1/object/public/investments.images/${imagePath}`;
  console.log('getSupabaseImageUrl: Generated URL:', fullUrl);
  return fullUrl;
};
