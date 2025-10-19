import { Property } from '@/types';

// Definicje pól formularza
export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'date' | 'textarea' | 'email' | 'tel' | 'url';
  required?: boolean;
  section: string;
  options?: { value: string; label: string }[];
  placeholder?: string;
  helperText?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  gridSize?: {
    xs?: number;
    md?: number;
  };
}

// Sekcje formularza
export const FORM_SECTIONS = {
  BASIC: 'basic',
  MEDIA: 'media', 
  PHYSICAL: 'physical',
  PRICING: 'pricing',
  LOCATION: 'location',
  BUILDING: 'building',
  LAND: 'land',
  ADDITIONAL: 'additional',
  SELLING: 'selling',
  UTILITIES: 'utilities',
  EQUIPMENT: 'equipment',
  SECURITY: 'security',
  FEATURES: 'features'
} as const;

// Opcje dla pól select
export const PROPERTY_TYPES = [
  { value: 'dom', label: 'Dom' },
  { value: 'mieszkanie', label: 'Mieszkanie' },
  { value: 'garaz', label: 'Garaż' },
  { value: 'lokal', label: 'Lokal użytkowy' },
  { value: 'pokoj', label: 'Pokój' },
  { value: 'dzialka', label: 'Działka' },
];

const STATUS_OPTIONS = [
  { value: 'available', label: 'Dostępne' },
  { value: 'reserved', label: 'Zarezerwowane' },
  { value: 'sold', label: 'Sprzedane' }
];

const MARKET_OPTIONS = [
  { value: 'primary', label: 'Pierwotny' },
  { value: 'secondary', label: 'Wtórny' }
];

const BUILDING_MATERIAL_OPTIONS = [
  { value: 'brick', label: 'Cegła' },
  { value: 'concrete', label: 'Beton' },
  { value: 'wood', label: 'Drewno' },
  { value: 'steel', label: 'Stal' },
  { value: 'stone', label: 'Kamień' },
  { value: 'other', label: 'Inne' }
];

const HEATING_TYPE_OPTIONS = [
  { value: 'central', label: 'Centralne' },
  { value: 'gas', label: 'Gazowe' }, 
  { value: 'electric', label: 'Elektryczne' },
  { value: 'coal', label: 'Węglowe' },
  { value: 'heat_pump', label: 'Pompa ciepła' },
  { value: 'other', label: 'Inne' }
];

const STANDARD_OF_FINISH_OPTIONS = [
  { value: 'developer', label: 'Stan deweloperski' },
  { value: 'finished', label: 'Do zamieszkania' },
  { value: 'renovation', label: 'Do remontu' },
  { value: 'luxury', label: 'Luksusowy' }
];

const TYPE_OF_BUILDING_OPTIONS = [
  { value: 'apartment_building', label: 'Blok' },
  { value: 'tenement', label: 'Kamienica' },
  { value: 'house', label: 'Dom' },
  { value: 'villa', label: 'Willa' },
  { value: 'cottage', label: 'Domek' },
  { value: 'other', label: 'Inne' }
];

const TYPE_OF_LAND_OPTIONS = [
  { value: 'building', label: 'Budowlana' },
  { value: 'agricultural', label: 'Rolna' },
  { value: 'forest', label: 'Leśna' },
  { value: 'recreational', label: 'Rekreacyjna' },
  { value: 'commercial', label: 'Komercyjna' },
  { value: 'industrial', label: 'Przemysłowa' }
];

const FORM_OF_OWNERSHIP_OPTIONS = [
  { value: 'full_ownership', label: 'Własność' },
  { value: 'cooperative', label: 'Spółdzielcze' },
  { value: 'communal', label: 'Komunalne' },
  { value: 'perpetual_usufruct', label: 'Użytkowanie wieczyste' }
];

const SELLER_TYPE_OPTIONS = [
  { value: 'developer', label: 'Deweloper' },
  { value: 'agency', label: 'Biuro nieruchomości' },
  { value: 'private', label: 'Osoba prywatna' }
];

// Media i udogodnienia
const AVAILABLE_MEDIA_OPTIONS = [
  { value: 'electricity', label: 'Prąd' },
  { value: 'gas', label: 'Gaz' },
  { value: 'water', label: 'Woda' },
  { value: 'sewer', label: 'Kanalizacja' },
  { value: 'internet', label: 'Internet' },
  { value: 'phone', label: 'Telefon' },
  { value: 'cable_tv', label: 'Telewizja kablowa' },
  { value: 'heating', label: 'Ogrzewanie' }
];

const AVAILABLE_AGD_OPTIONS = [
  { value: 'dishwasher', label: 'Zmywarka' },
  { value: 'washing_machine', label: 'Pralka' },
  { value: 'dryer', label: 'Suszarka' },
  { value: 'refrigerator', label: 'Lodówka' },
  { value: 'freezer', label: 'Zamrażarka' },
  { value: 'oven', label: 'Piekarnik' },
  { value: 'microwave', label: 'Mikrofalówka' },
  { value: 'stove', label: 'Kuchenka' },
  { value: 'hood', label: 'Okap' },
  { value: 'air_conditioning', label: 'Klimatyzacja' }
];

const AVAILABLE_SECURITY_OPTIONS = [
  { value: 'alarm', label: 'Alarm' },
  { value: 'monitoring', label: 'Monitoring' },
  { value: 'security_guard', label: 'Ochrona' },
  { value: 'intercom', label: 'Domofon' },
  { value: 'closed_circuit', label: 'Osiedle zamknięte' },
  { value: 'fence', label: 'Ogrodzenie' },
  { value: 'security_doors', label: 'Drzwi antywłamaniowe' },
  { value: 'roller_shutters', label: 'Rolety antywłamaniowe' }
];

const ADDITIONAL_FEATURES_OPTIONS = [
  { value: 'balcony', label: 'Balkon' },
  { value: 'terrace', label: 'Taras' },
  { value: 'garden', label: 'Ogród' },
  { value: 'garage', label: 'Garaż' },
  { value: 'parking', label: 'Miejsce parkingowe' },
  { value: 'elevator', label: 'Winda' },
  { value: 'cellar', label: 'Piwnica' },
  { value: 'attic', label: 'Strych' },
  { value: 'fireplace', label: 'Kominek' },
  { value: 'swimming_pool', label: 'Basen' },
  { value: 'sauna', label: 'Sauna' },
  { value: 'gym', label: 'Siłownia' },
  { value: 'playground', label: 'Plac zabaw' }
];

// Pola bazowe dla wszystkich typów
const BASE_FIELDS: FormFieldConfig[] = [
  // Sekcja podstawowa
  {
    name: 'investment_id',
    label: 'Inwestycja (opcjonalne)',
    type: 'select',
    required: false,
    section: FORM_SECTIONS.BASIC,
    helperText: 'Opcjonalnie: wybierz inwestycję, do której należy ta nieruchomość. Pozostaw puste dla nieruchomości niezrzeszonych.',
    options: [] // Będzie wypełnione dynamicznie
  },
  {
    name: 'name',
    label: 'Nazwa nieruchomości',
    type: 'text',
    required: true,
    section: FORM_SECTIONS.BASIC,
    placeholder: 'np. Apartament 2-pokojowy z balkonem',
    helperText: 'Opisowa nazwa nieruchomości'
  },
  {
    name: 'identifier',
    label: 'Identyfikator',
    type: 'text', 
    required: false, // Nie wymagane - może być autogenerowane
    section: FORM_SECTIONS.BASIC,
    placeholder: 'np. A-101, Dom-05 lub zostaw puste dla auto (ABC-123)',
    helperText: 'Identyfikator nieruchomości (opcjonalnie - jeśli pusty, zostanie wygenerowany automatycznie)',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'type',
    label: 'Typ',
    type: 'select',
    required: true,
    section: FORM_SECTIONS.BASIC,
    options: PROPERTY_TYPES,
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'description',
    label: 'Opis',
    type: 'textarea',
    section: FORM_SECTIONS.BASIC,
    placeholder: 'Krótki opis nieruchomości...'
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    section: FORM_SECTIONS.BASIC,
    options: STATUS_OPTIONS,
    helperText: 'Aktualny status sprzedaży',
    gridSize: { xs: 12, md: 4 }
  },

  // Sekcja cenowa  
  {
    name: 'price_total',
    label: 'Cena całkowita (PLN)',
    type: 'number',
    required: true,
    section: FORM_SECTIONS.PRICING,
    min: 0,
    step: 0.01,
    helperText: 'Cena całkowita nieruchomości (brutto z VAT)',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'price_per_sqm',
    label: 'Cena za m² (PLN)',
    type: 'number',
    section: FORM_SECTIONS.PRICING,
    min: 0,
    step: 0.01,
    helperText: 'Obliczana automatycznie na podstawie ceny całkowitej',
    disabled: true,
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'market',
    label: 'Rynek',
    type: 'select',
    required: true,
    section: FORM_SECTIONS.PRICING,
    options: MARKET_OPTIONS,
    helperText: 'Typ rynku nieruchomości',
    gridSize: { xs: 12, md: 6 }
  },

  // Sekcja lokalizacji
  {
    name: 'city',
    label: 'Miasto',
    type: 'text',
    section: FORM_SECTIONS.LOCATION,
    helperText: 'Miasto gdzie znajduje się nieruchomość',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'district', 
    label: 'Dzielnica',
    type: 'text',
    section: FORM_SECTIONS.LOCATION,
    helperText: 'Dzielnica lub osiedle',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'street',
    label: 'Ulica',
    type: 'text',
    section: FORM_SECTIONS.LOCATION,
    helperText: 'Nazwa ulicy',
    gridSize: { xs: 12, md: 8 }
  },
  {
    name: 'house_number',
    label: 'Numer domu',
    type: 'text',
    section: FORM_SECTIONS.LOCATION,
    helperText: 'Numer budynku',
    gridSize: { xs: 6, md: 2 }
  },

  // Media i zdjęcia
  {
    name: 'video_url',
    label: 'URL prezentacji wideo',
    type: 'url',
    section: FORM_SECTIONS.MEDIA,
    placeholder: 'https://...',
    helperText: 'Link do prezentacji wideo',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'virtual_tour_url',
    label: 'URL wirtualnego spaceru',
    type: 'url',
    section: FORM_SECTIONS.MEDIA,
    placeholder: 'https://...',
    helperText: 'Link do wirtualnego spaceru',
    gridSize: { xs: 12, md: 6 }
  },

  // Informacje sprzedażowe
  {
    name: 'seller_type',
    label: 'Typ sprzedającego',
    type: 'select',
    section: FORM_SECTIONS.SELLING,
    options: SELLER_TYPE_OPTIONS,
    helperText: 'Rodzaj podmiotu sprzedającego',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'contact_email',
    label: 'Email kontaktowy',
    type: 'email',
    section: FORM_SECTIONS.SELLING,
    placeholder: 'kontakt@example.com',
    helperText: 'Adres email do kontaktu',
    gridSize: { xs: 12, md: 6 }
  },
  {
    name: 'contact_phone',
    label: 'Telefon kontaktowy',
    type: 'tel',
    section: FORM_SECTIONS.SELLING,
    placeholder: '+48 123 456 789',
    helperText: 'Numer telefonu do kontaktu',
    gridSize: { xs: 12, md: 6 }
  }
];

// Konfiguracja pól dla poszczególnych typów nieruchomości
export const PROPERTY_TYPE_FIELDS: Record<string, FormFieldConfig[]> = {
  // DOM
  dom: [
    ...BASE_FIELDS,
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia użytkowa domu',
      gridSize: { xs: 6, md: 4 }
    },
    {
      name: 'rooms',
      label: 'Liczba pokoi',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 1,
      step: 1,
      helperText: 'Liczba pokoi mieszkalnych',
      gridSize: { xs: 6, md: 4 }
    },
    {
      name: 'total_floors',
      label: 'Liczba kondygnacji',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 1,
      helperText: 'Liczba kondygnacji domu',
      gridSize: { xs: 12, md: 4 }
    },
    // Szczegóły budynku
    {
      name: 'construction_year',
      label: 'Rok budowy',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 1800,
      max: new Date().getFullYear() + 10,
      helperText: 'Rok budowy lub planowanego oddania',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'building_material',
      label: 'Materiał budynku',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: BUILDING_MATERIAL_OPTIONS,
      helperText: 'Główny materiał konstrukcyjny',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'heating_type',
      label: 'Typ ogrzewania',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: HEATING_TYPE_OPTIONS,
      helperText: 'System ogrzewania',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'standard_of_finish',
      label: 'Standard wykończenia',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: STANDARD_OF_FINISH_OPTIONS,
      helperText: 'Poziom wykończenia wnętrza',
      gridSize: { xs: 12, md: 4 }
    },
    // Działka
    {
      name: 'dimensions',
      label: 'Wymiary działki',
      type: 'text',
      section: FORM_SECTIONS.LAND,
      placeholder: 'np. 20m x 30m',
      helperText: 'Wymiary działki',
      gridSize: { xs: 12, md: 6 }
    },
    {
      name: 'fencing',
      label: 'Działka ogrodzona',
      type: 'checkbox',
      section: FORM_SECTIONS.LAND
    },
    // Media i instalacje
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Wyposażenie
    {
      name: 'available_agd',
      label: 'Dostępny sprzęt AGD',
      type: 'multiselect',
      section: FORM_SECTIONS.EQUIPMENT,
      options: AVAILABLE_AGD_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Bezpieczeństwo
    {
      name: 'available_security',
      label: 'Systemy zabezpieczeń',
      type: 'multiselect',
      section: FORM_SECTIONS.SECURITY,
      options: AVAILABLE_SECURITY_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Dodatkowe udogodnienia
    {
      name: 'additional_features',
      label: 'Dodatkowe udogodnienia',
      type: 'multiselect',
      section: FORM_SECTIONS.FEATURES,
      options: ADDITIONAL_FEATURES_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    }
  ],

  // MIESZKANIE
  mieszkanie: [
    ...BASE_FIELDS,
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia użytkowa mieszkania',
      gridSize: { xs: 6, md: 4 }
    },
    {
      name: 'rooms',
      label: 'Liczba pokoi',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 1,
      step: 1,
      helperText: 'Liczba pokoi mieszkalnych',
      gridSize: { xs: 6, md: 4 }
    },
    {
      name: 'flat_number',
      label: 'Numer mieszkania',
      type: 'text',
      section: FORM_SECTIONS.LOCATION,
      helperText: 'Numer lokalu',
      gridSize: { xs: 6, md: 2 }
    },
    // Szczegóły budynku
    {
      name: 'floor',
      label: 'Piętro',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 0,
      helperText: 'Na którym piętrze (0 = parter)',
      gridSize: { xs: 6, md: 3 }
    },
    {
      name: 'total_floors',
      label: 'Liczba pięter',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 1,
      helperText: 'Całkowita liczba pięter w budynku',
      gridSize: { xs: 6, md: 3 }
    },
    {
      name: 'type_of_building',
      label: 'Typ budynku',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: TYPE_OF_BUILDING_OPTIONS,
      helperText: 'Rodzaj budynku',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'construction_year',
      label: 'Rok budowy',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 1800,
      max: new Date().getFullYear() + 10,
      helperText: 'Rok budowy lub planowanego oddania',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'building_material',
      label: 'Materiał budynku',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: BUILDING_MATERIAL_OPTIONS,
      helperText: 'Główny materiał konstrukcyjny',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'heating_type',
      label: 'Typ ogrzewania',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: HEATING_TYPE_OPTIONS,
      helperText: 'System ogrzewania',
      gridSize: { xs: 12, md: 3 }
    },
    {
      name: 'standard_of_finish',
      label: 'Standard wykończenia',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: STANDARD_OF_FINISH_OPTIONS,
      helperText: 'Poziom wykończenia wnętrza',
      gridSize: { xs: 12, md: 3 }
    },
    // Opłaty
    {
      name: 'maintenance_fee',
      label: 'Opłata eksploatacyjna (PLN)',
      type: 'number',
      section: FORM_SECTIONS.PRICING,
      min: 0,
      step: 0.01,
      helperText: 'Miesięczna opłata eksploatacyjna',
      gridSize: { xs: 12, md: 6 }
    },
    {
      name: 'form_of_ownership',
      label: 'Forma własności',
      type: 'select',
      section: FORM_SECTIONS.ADDITIONAL,
      options: FORM_OF_OWNERSHIP_OPTIONS,
      helperText: 'Forma prawna własności',
      gridSize: { xs: 12, md: 6 }
    },
    // Media i instalacje
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Wyposażenie
    {
      name: 'available_agd',
      label: 'Dostępny sprzęt AGD',
      type: 'multiselect',
      section: FORM_SECTIONS.EQUIPMENT,
      options: AVAILABLE_AGD_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Bezpieczeństwo
    {
      name: 'available_security',
      label: 'Systemy zabezpieczeń',
      type: 'multiselect',
      section: FORM_SECTIONS.SECURITY,
      options: AVAILABLE_SECURITY_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Dodatkowe udogodnienia
    {
      name: 'additional_features',
      label: 'Dodatkowe udogodnienia',
      type: 'multiselect',
      section: FORM_SECTIONS.FEATURES,
      options: ADDITIONAL_FEATURES_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    }
  ],

  // POKÓJ
  pokoj: [
    ...BASE_FIELDS,
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia pokoju',
      gridSize: { xs: 12, md: 6 }
    },
    {
      name: 'flat_number',
      label: 'Numer mieszkania/domu',
      type: 'text',
      section: FORM_SECTIONS.LOCATION,
      helperText: 'Numer lokalu',
      gridSize: { xs: 6, md: 3 }
    },
    {
      name: 'floor',
      label: 'Piętro',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 0,
      helperText: 'Na którym piętrze (0 = parter)',
      gridSize: { xs: 6, md: 3 }
    },
    // Wynajem
    {
      name: 'rental',
      label: 'Na wynajem',
      type: 'checkbox',
      section: FORM_SECTIONS.PRICING
    },
    {
      name: 'available_from',
      label: 'Dostępny od',
      type: 'date',
      section: FORM_SECTIONS.ADDITIONAL,
      helperText: 'Data dostępności pokoju',
      gridSize: { xs: 12, md: 6 }
    },
    // Media podstawowe
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS.filter(m => ['electricity', 'water', 'internet', 'heating'].includes(m.value)),
      gridSize: { xs: 12, md: 6 }
    },
    // Podstawowe udogodnienia
    {
      name: 'additional_features',
      label: 'Udogodnienia',
      type: 'multiselect',
      section: FORM_SECTIONS.FEATURES,
      options: ADDITIONAL_FEATURES_OPTIONS.filter(f => ['balcony', 'parking', 'elevator'].includes(f.value)),
      gridSize: { xs: 12, md: 6 }
    }
  ],

  // GARAŻ
  garaz: [
    ...BASE_FIELDS.filter(f => f.name !== 'rooms'), // Garaż nie ma pokoi
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia garażu',
      gridSize: { xs: 12, md: 6 }
    },
    {
      name: 'floor',
      label: 'Poziom/Piętro',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      helperText: 'Poziom garażu (np. -1 dla podziemia)',
      gridSize: { xs: 12, md: 6 }
    },
    // Dostęp
    {
      name: 'dimensions',
      label: 'Wymiary',
      type: 'text',
      section: FORM_SECTIONS.PHYSICAL,
      placeholder: 'np. 3m x 6m',
      helperText: 'Wymiary garażu',
      gridSize: { xs: 12, md: 6 }
    },
    // Media podstawowe
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS.filter(m => ['electricity', 'water'].includes(m.value)),
      gridSize: { xs: 12, md: 6 }
    },
    // Bezpieczeństwo
    {
      name: 'available_security',
      label: 'Zabezpieczenia',
      type: 'multiselect',
      section: FORM_SECTIONS.SECURITY,
      options: AVAILABLE_SECURITY_OPTIONS.filter(s => ['alarm', 'monitoring', 'security_doors'].includes(s.value)),
      gridSize: { xs: 12, md: 6 }
    }
  ],

  // LOKAL UŻYTKOWY
  lokal: [
    ...BASE_FIELDS.filter(f => f.name !== 'rooms'), // Lokal może nie mieć typowych pokoi
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia użytkowa lokalu',
      gridSize: { xs: 12, md: 6 }
    },
    {
      name: 'floor',
      label: 'Piętro',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 0,
      helperText: 'Na którym piętrze (0 = parter)',
      gridSize: { xs: 6, md: 3 }
    },
    {
      name: 'flat_number',
      label: 'Numer lokalu',
      type: 'text',
      section: FORM_SECTIONS.LOCATION,
      helperText: 'Numer lokalu',
      gridSize: { xs: 6, md: 3 }
    },
    // Przeznaczenie
    {
      name: 'available_intended_use',
      label: 'Dostępne przeznaczenie',
      type: 'multiselect',
      section: FORM_SECTIONS.ADDITIONAL,
      options: [
        { value: 'commercial', label: 'Komercyjne' },
        { value: 'office', label: 'Biurowe' },
        { value: 'retail', label: 'Handlowe' },
        { value: 'service', label: 'Usługowe' },
        { value: 'warehouse', label: 'Magazynowe' },
        { value: 'industrial', label: 'Przemysłowe' }
      ],
      gridSize: { xs: 12, md: 6 }
    },
    // Szczegóły budynku
    {
      name: 'type_of_building',
      label: 'Typ budynku',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: TYPE_OF_BUILDING_OPTIONS,
      helperText: 'Rodzaj budynku',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'construction_year',
      label: 'Rok budowy',
      type: 'number',
      section: FORM_SECTIONS.BUILDING,
      min: 1800,
      max: new Date().getFullYear() + 10,
      helperText: 'Rok budowy lub planowanego oddania',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'standard_of_finish',
      label: 'Standard wykończenia',
      type: 'select',
      section: FORM_SECTIONS.BUILDING,
      options: STANDARD_OF_FINISH_OPTIONS,
      helperText: 'Poziom wykończenia wnętrza',
      gridSize: { xs: 12, md: 4 }
    },
    // Opłaty
    {
      name: 'maintenance_fee',
      label: 'Opłata eksploatacyjna (PLN)',
      type: 'number',
      section: FORM_SECTIONS.PRICING,
      min: 0,
      step: 0.01,
      helperText: 'Miesięczna opłata eksploatacyjna',
      gridSize: { xs: 12, md: 6 }
    },
    // Media i instalacje
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Bezpieczeństwo
    {
      name: 'available_security',
      label: 'Systemy zabezpieczeń',
      type: 'multiselect',
      section: FORM_SECTIONS.SECURITY,
      options: AVAILABLE_SECURITY_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    },
    // Dodatkowe udogodnienia
    {
      name: 'additional_features',
      label: 'Dodatkowe udogodnienia',
      type: 'multiselect',
      section: FORM_SECTIONS.FEATURES,
      options: ADDITIONAL_FEATURES_OPTIONS.filter(f => ['parking', 'elevator', 'cellar'].includes(f.value)),
      gridSize: { xs: 12, md: 6 }
    }
  ],

  // DZIAŁKA
  dzialka: [
    ...BASE_FIELDS.filter(f => !['rooms', 'maintenance_fee'].includes(f.name)), // Działka nie ma pokoi ani opłat eksploatacyjnych
    // Charakterystyka fizyczna
    {
      name: 'floor_area',
      label: 'Powierzchnia (m²)',
      type: 'number',
      required: true,
      section: FORM_SECTIONS.PHYSICAL,
      min: 0,
      step: 0.01,
      helperText: 'Powierzchnia działki',
      gridSize: { xs: 12, md: 6 }
    },
    // Szczegóły działki
    {
      name: 'type_of_land',
      label: 'Typ działki',
      type: 'select',
      section: FORM_SECTIONS.LAND,
      options: TYPE_OF_LAND_OPTIONS,
      helperText: 'Rodzaj działki/terenu',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'dimensions',
      label: 'Wymiary działki',
      type: 'text',
      section: FORM_SECTIONS.LAND,
      placeholder: 'np. 20m x 30m',
      helperText: 'Wymiary działki',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'place_of_land',
      label: 'Miejsce działki',
      type: 'text',
      section: FORM_SECTIONS.LAND,
      helperText: 'Lokalizacja działki (miasto/wieś)',
      gridSize: { xs: 12, md: 4 }
    },
    {
      name: 'fencing',
      label: 'Działka ogrodzona',
      type: 'checkbox',
      section: FORM_SECTIONS.LAND
    },
    // Plan zagospodarowania
    {
      name: 'land_development_plan',
      label: 'Plan zagospodarowania terenu',
      type: 'url',
      section: FORM_SECTIONS.ADDITIONAL,
      placeholder: 'https://...',
      helperText: 'Link do planu zagospodarowania terenu'
    },
    // Przeznaczenie
    {
      name: 'available_intended_use',
      label: 'Dostępne przeznaczenie',
      type: 'multiselect',
      section: FORM_SECTIONS.ADDITIONAL,
      options: [
        { value: 'building', label: 'Budowlane' },
        { value: 'agricultural', label: 'Rolnicze' },
        { value: 'recreational', label: 'Rekreacyjne' },
        { value: 'commercial', label: 'Komercyjne' },
        { value: 'industrial', label: 'Przemysłowe' }
      ],
      gridSize: { xs: 12, md: 6 }
    },
    // Media
    {
      name: 'available_media',
      label: 'Dostępne media',
      type: 'multiselect',
      section: FORM_SECTIONS.UTILITIES,
      options: AVAILABLE_MEDIA_OPTIONS,
      gridSize: { xs: 12, md: 6 }
    }
  ]
};

// Funkcja pomocnicza do pobierania pól dla danego typu
export const getFieldsForPropertyType = (propertyType: string): FormFieldConfig[] => {
  return PROPERTY_TYPE_FIELDS[propertyType] || BASE_FIELDS;
};

// Funkcja pomocnicza do grupowania pól według sekcji
export const groupFieldsBySection = (fields: FormFieldConfig[]) => {
  return fields.reduce((acc, field) => {
    if (!acc[field.section]) {
      acc[field.section] = [];
    }
    acc[field.section].push(field);
    return acc;
  }, {} as Record<string, FormFieldConfig[]>);
};

// Mapowanie sekcji na tytuły
export const SECTION_TITLES: Record<string, string> = {
  [FORM_SECTIONS.BASIC]: 'Informacje podstawowe',
  [FORM_SECTIONS.MEDIA]: 'Zdjęcia i media',
  [FORM_SECTIONS.PHYSICAL]: 'Charakterystyka fizyczna',
  [FORM_SECTIONS.PRICING]: 'Informacje cenowe',
  [FORM_SECTIONS.LOCATION]: 'Informacje o lokalizacji',
  [FORM_SECTIONS.BUILDING]: 'Szczegóły budynku',
  [FORM_SECTIONS.LAND]: 'Szczegóły działki',
  [FORM_SECTIONS.ADDITIONAL]: 'Dodatkowe informacje',
  [FORM_SECTIONS.SELLING]: 'Informacje sprzedażowe',
  [FORM_SECTIONS.UTILITIES]: 'Media i instalacje',
  [FORM_SECTIONS.EQUIPMENT]: 'Wyposażenie i sprzęt',
  [FORM_SECTIONS.SECURITY]: 'Bezpieczeństwo i ochrona',
  [FORM_SECTIONS.FEATURES]: 'Dodatkowe udogodnienia'
};
