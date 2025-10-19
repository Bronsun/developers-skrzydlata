import { FormFieldConfig } from '@/config/propertyFormFields';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  fieldErrors: { [key: string]: string };
}

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePostalCode = (postalCode: string): boolean => {
  const postalCodeRegex = /^\d{2}-\d{3}$/;
  return postalCodeRegex.test(postalCode);
};

export const validatePropertyForm = (
  formData: any,
  fields: FormFieldConfig[]
): ValidationResult => {
  const errors: ValidationError[] = [];
  const fieldErrors: { [key: string]: string } = {};

  // Validate each field based on its configuration
  fields.forEach(field => {
    const value = formData[field.name];
    const fieldValue = typeof value === 'string' ? value.trim() : value;

    // Required field validation
    if (field.required) {
      if (!fieldValue || (typeof fieldValue === 'string' && fieldValue === '')) {
        const error = `Pole "${field.label}" jest wymagane`;
        errors.push({ field: field.name, message: error });
        fieldErrors[field.name] = error;
        return;
      }

      // Special validation for arrays (multiselect)
      if (Array.isArray(fieldValue) && fieldValue.length === 0) {
        const error = `Pole "${field.label}" jest wymagane`;
        errors.push({ field: field.name, message: error });
        fieldErrors[field.name] = error;
        return;
      }
    }

    // Skip further validation if field is empty and not required
    if (!fieldValue || (typeof fieldValue === 'string' && fieldValue === '')) {
      return;
    }

    // Type-specific validation
    switch (field.type) {
      case 'number':
        const numValue = parseFloat(fieldValue as string);
        if (isNaN(numValue)) {
          const error = `Pole "${field.label}" musi zawierać poprawną liczbę`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        } else {
          // Min/max validation
          if (field.min !== undefined && numValue < field.min) {
            const error = `Pole "${field.label}" musi być większe lub równe ${field.min}`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          }
          if (field.max !== undefined && numValue > field.max) {
            const error = `Pole "${field.label}" nie może być większe niż ${field.max}`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          }
          // Special validation for price and area fields
          if (['price_total', 'price_per_sqm', 'floor_area', 'maintenance_fee'].includes(field.name) && numValue <= 0) {
            const error = `Pole "${field.label}" musi być większe od 0`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          }
        }
        break;

      case 'email':
        if (!validateEmail(fieldValue as string)) {
          const error = `Pole "${field.label}" musi zawierać poprawny adres e-mail`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        }
        break;

      case 'tel':
        if (!validatePhone(fieldValue as string)) {
          const error = `Pole "${field.label}" musi zawierać poprawny numer telefonu`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        }
        break;

      case 'url':
        if (!validateUrl(fieldValue as string)) {
          const error = `Pole "${field.label}" musi zawierać poprawny adres URL`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        }
        break;

      case 'text':
        // Special validation for specific fields
        if (field.name === 'postal_code' && !validatePostalCode(fieldValue as string)) {
          const error = `Pole "${field.label}" musi mieć format XX-XXX (np. 00-001)`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        }
        
        // Identifier validation - should be unique and not empty
        if (field.name === 'identifier') {
          const identifier = (fieldValue as string).trim();
          if (identifier.length < 1) {
            const error = `Pole "${field.label}" nie może być puste`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          } else if (identifier.length > 50) {
            const error = `Pole "${field.label}" nie może być dłuższe niż 50 znaków`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          }
        }
        
        // Name validation
        if (field.name === 'name') {
          const name = (fieldValue as string).trim();
          if (name.length < 2) {
            const error = `Pole "${field.label}" musi mieć co najmniej 2 znaki`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          } else if (name.length > 200) {
            const error = `Pole "${field.label}" nie może być dłuższe niż 200 znaków`;
            errors.push({ field: field.name, message: error });
            fieldErrors[field.name] = error;
          }
        }
        break;

      case 'date':
        // Validate date format and logical constraints
        const dateValue = new Date(fieldValue as string);
        if (isNaN(dateValue.getTime())) {
          const error = `Pole "${field.label}" musi zawierać poprawną datę`;
          errors.push({ field: field.name, message: error });
          fieldErrors[field.name] = error;
        } else {
          // Special validation for available_from - shouldn't be in the past
          if (field.name === 'available_from') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (dateValue < today) {
              const error = `Pole "${field.label}" nie może być datą z przeszłości`;
              errors.push({ field: field.name, message: error });
              fieldErrors[field.name] = error;
            }
          }
        }
        break;
    }
  });

  // Cross-field validation
  validateCrossFields(formData, errors, fieldErrors);

  return {
    isValid: errors.length === 0,
    errors,
    fieldErrors
  };
};

const validateCrossFields = (
  formData: any,
  errors: ValidationError[],
  fieldErrors: { [key: string]: string }
) => {
  const propertyType = formData.type;

  // Type-specific validation
  if (propertyType === 'dzialka') {
    // Land plots shouldn't have rooms, floors, or construction year in most cases
    if (formData.rooms && parseInt(formData.rooms) > 0) {
      const warning = `Działki zazwyczaj nie mają pokoi. Sprawdź czy typ nieruchomości jest prawidłowy.`;
      errors.push({ field: 'rooms', message: warning });
      fieldErrors['rooms'] = warning;
    }
  } else if (propertyType === 'garaz') {
    // Garages shouldn't have rooms
    if (formData.rooms && parseInt(formData.rooms) > 0) {
      const warning = `Garaże zazwyczaj nie mają pokoi. Sprawdź czy typ nieruchomości jest prawidłowy.`;
      errors.push({ field: 'rooms', message: warning });
      fieldErrors['rooms'] = warning;
    }
  } else if (propertyType === 'mieszkanie' || propertyType === 'dom' || propertyType === 'pokoj') {
    // Residential properties should have rooms
    if (!formData.rooms || parseInt(formData.rooms) <= 0) {
      const error = `${propertyType === 'mieszkanie' ? 'Mieszkania' : propertyType === 'dom' ? 'Domy' : 'Pokoje'} powinny mieć określoną liczbę pokoi`;
      errors.push({ field: 'rooms', message: error });
      fieldErrors['rooms'] = error;
    }
  }

  // Price per sqm should match calculated value (with some tolerance)
  const totalPrice = parseFloat(formData.price_total);
  const floorArea = parseFloat(formData.floor_area);
  const pricePerSqm = parseFloat(formData.price_per_sqm);

  if (totalPrice && floorArea && pricePerSqm) {
    const calculatedPricePerSqm = totalPrice / floorArea;
    const difference = Math.abs(calculatedPricePerSqm - pricePerSqm);
    const tolerance = calculatedPricePerSqm * 0.01; // 1% tolerance

    if (difference > tolerance) {
      const error = `Cena za m² nie zgadza się z obliczoną wartością (${calculatedPricePerSqm.toFixed(2)} PLN/m²)`;
      errors.push({ field: 'price_per_sqm', message: error });
      fieldErrors['price_per_sqm'] = error;
    }
  }

  // Floor shouldn't be higher than total floors
  const floor = parseInt(formData.floor);
  const totalFloors = parseInt(formData.total_floors);

  if (floor && totalFloors && floor > totalFloors) {
    const error = `Piętro nie może być wyższe niż całkowita liczba pięter`;
    errors.push({ field: 'floor', message: error });
    fieldErrors['floor'] = error;
  }

  // Construction year validation
  const constructionYear = parseInt(formData.construction_year);
  if (constructionYear) {
    const currentYear = new Date().getFullYear();
    if (constructionYear < 1800 || constructionYear > currentYear + 5) {
      const error = `Rok budowy musi być między 1800 a ${currentYear + 5}`;
      errors.push({ field: 'construction_year', message: error });
      fieldErrors['construction_year'] = error;
    }
  }

  // Coordinates validation - should be valid for Poland
  const latitude = parseFloat(formData.latitude);
  const longitude = parseFloat(formData.longitude);

  if (latitude && (latitude < 49 || latitude > 55)) {
    const error = `Szerokość geograficzna dla Polski powinna być między 49 a 55`;
    errors.push({ field: 'latitude', message: error });
    fieldErrors['latitude'] = error;
  }

  if (longitude && (longitude < 14 || longitude > 25)) {
    const error = `Długość geograficzna dla Polski powinna być między 14 a 25`;
    errors.push({ field: 'longitude', message: error });
    fieldErrors['longitude'] = error;
  }
};
