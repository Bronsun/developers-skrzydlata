import { Property } from '@/types';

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

export const validateCompanyForm = (form: any): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};

  if (!form.name?.trim()) {
    errors.name = 'Nazwa firmy jest wymagana';
  }

  if (!form.office_address?.trim()) {
    errors.office_address = 'Adres biura sprzedaży jest wymagany';
  }

  if (!form.business_address?.trim()) {
    errors.business_address = 'Adres siedziby firmy jest wymagany';
  }

  if (!form.contact_email?.trim()) {
    errors.contact_email = 'E-mail kontaktowy jest wymagany';
  } else if (!validateEmail(form.contact_email)) {
    errors.contact_email = 'Nieprawidłowy format e-mail';
  }

  if (!form.contact_phone?.trim()) {
    errors.contact_phone = 'Telefon kontaktowy jest wymagany';
  } else if (!validatePhone(form.contact_phone)) {
    errors.contact_phone = 'Nieprawidłowy format telefonu';
  }

  if (form.website_url?.trim() && !validateUrl(form.website_url)) {
    errors.website_url = 'Nieprawidłowy format URL';
  }

  return errors;
};

export const validateProjectForm = (form: any): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};

  if (!form.name?.trim()) {
    errors.name = 'Nazwa inwestycji jest wymagana';
  }

  if (!form.sales_office_address?.trim()) {
    errors.sales_office_address = 'Adres biura sprzedaży jest wymagany';
  }

  if (!form.sales_start_date) {
    errors.sales_start_date = 'Data rozpoczęcia sprzedaży jest wymagana';
  }

  // Validate end date is after start date if both are provided
  if (form.sales_start_date && form.sales_end_date) {
    const startDate = new Date(form.sales_start_date);
    const endDate = new Date(form.sales_end_date);
    if (endDate <= startDate) {
      errors.sales_end_date = 'Data zakończenia sprzedaży musi być późniejsza niż data rozpoczęcia';
    }
  }

  if (form.prospectus_url?.trim() && !validateUrl(form.prospectus_url)) {
    errors.prospectus_url = 'Nieprawidłowy format URL';
  }

  return errors;
};

export const validatePropertyForm = (form: any): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};

  // Identifier is now optional - will be auto-generated if not provided

  if (!form.type?.trim()) {
    errors.type = 'Typ nieruchomości jest wymagany';
  }

  if (!form.floor_area || parseFloat(form.floor_area) <= 0) {
    errors.floor_area = 'Powierzchnia musi być większa od 0';
  }

  if (!form.rooms || parseInt(form.rooms) <= 0) {
    errors.rooms = 'Liczba pokoi musi być większa od 0';
  }

  if (!form.price_total || parseFloat(form.price_total) <= 0) {
    errors.price_total = 'Cena musi być większa od 0';
  }

  return errors;
};
