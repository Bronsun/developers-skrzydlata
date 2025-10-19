/**
 * Utility functions for generating and parsing property slugs
 * Format: {property-name}-{property-identifier}
 * Example: "nowoczesne-mieszkanie-m2-apt-101" for property "Nowoczesne mieszkanie M2" with identifier "APT-101"
 */

/**
 * Converts a string to a URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    // Replace Polish characters
    .replace(/ą/g, 'a')
    .replace(/ć/g, 'c')
    .replace(/ę/g, 'e')
    .replace(/ł/g, 'l')
    .replace(/ń/g, 'n')
    .replace(/ó/g, 'o')
    .replace(/ś/g, 's')
    .replace(/ź/g, 'z')
    .replace(/ż/g, 'z')
    // Replace spaces and special characters with hyphens
    .replace(/[^a-z0-9]+/g, '-')
    // Remove leading/trailing hyphens and multiple consecutive hyphens
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

/**
 * Generates a unique slug for a property based on its name and identifier
 */
export function generatePropertySlug(name: string, identifier: string): string {
  const nameSlug = slugify(name);
  const identifierSlug = slugify(identifier);
  
  // Combine name and identifier with a separator
  return `${nameSlug}-${identifierSlug}`;
}

/**
 * Parses a property slug to extract the identifier
 * This function assumes the identifier is the last part after the final hyphen
 * that matches the original identifier pattern
 */
export function parsePropertySlug(slug: string): { nameSlug: string; identifierSlug: string } {
  const parts = slug.split('-');
  if (parts.length < 2) {
    throw new Error('Invalid property slug format');
  }
  
  // Try to find where the identifier starts
  // We'll assume identifier is the last meaningful part
  // This is a simple approach - in production you might want more sophisticated parsing
  const identifierSlug = parts[parts.length - 1];
  const nameSlug = parts.slice(0, -1).join('-');
  
  return { nameSlug, identifierSlug };
}

/**
 * Validates if a slug has the correct format
 */
export function isValidPropertySlug(slug: string): boolean {
  // Check if slug contains only lowercase letters, numbers, and hyphens
  // and doesn't start or end with hyphen
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
}
