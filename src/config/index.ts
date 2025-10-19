import { PROPERTY_TYPES } from './propertyTypes';
import { PROPERTY_STATUS } from './propertyStatus';
import { PROPERTY_FIELDS } from './propertyFields';

// Re-export everything from propertyOptions for convenience
export * from './propertyOptions';

// Re-export dynamic form configuration
export * from './propertyFormFields';

// Market options
export const MARKET_VALUES = {
  PRIMARY: 'primary' as const,
  SECONDARY: 'secondary' as const,
} as const;

// Property status constants
export const PROPERTY_STATUS_VALUES = {
  AVAILABLE: 'available' as const,
  RESERVED: 'reserved' as const,
  SOLD: 'sold' as const,
} as const;

// Property type constants  
export const PROPERTY_TYPE_VALUES = {
  DOM: 'dom' as const,
  MIESZKANIE: 'mieszkanie' as const,
  GARAZ: 'garaz' as const,
  LOKAL: 'lokal' as const,
  POKOJ: 'pokoj' as const,
  DZIALKA: 'dzialka' as const,
} as const;

// Default property values
export const PROPERTY_DEFAULTS = {
  TYPE: PROPERTY_TYPE_VALUES.MIESZKANIE,
  STATUS: PROPERTY_STATUS_VALUES.AVAILABLE,
  MARKET: MARKET_VALUES.PRIMARY,
} as const;

// Helper functions
export function getPropertyStatusLabel(status: string): string {
  const statusConfig = PROPERTY_STATUS.find(s => s.value === status);
  return statusConfig?.label || status;
}

export function getPropertyTypeLabel(type: string): string {
  const typeConfig = PROPERTY_TYPES.find(t => t.value === type);
  return typeConfig?.label || type;
}

export function getPropertyStatusColor(status: string): 'success' | 'warning' | 'info' | 'error' {
  switch (status) {
    case PROPERTY_STATUS_VALUES.AVAILABLE:
      return 'success';
    case PROPERTY_STATUS_VALUES.RESERVED:
      return 'warning';
    case PROPERTY_STATUS_VALUES.SOLD:
      return 'info';
    default:
      return 'error';
  }
}

// Re-export existing configs
export { PROPERTY_TYPES, PROPERTY_STATUS, PROPERTY_FIELDS };
