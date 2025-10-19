// Options for property multi-select fields (converted to checkboxes)

export const AVAILABLE_MEDIA_OPTIONS = [
  { value: 'electricity', label: 'Prąd' },
  { value: 'gas', label: 'Gaz' },
  { value: 'water', label: 'Woda' },
  { value: 'sewer', label: 'Kanalizacja' },
  { value: 'internet', label: 'Internet' },
  { value: 'phone', label: 'Telefon' },
  { value: 'cable_tv', label: 'Telewizja kablowa' },
  { value: 'heating', label: 'Ogrzewanie' },
];

export const AVAILABLE_AGD_OPTIONS = [
  { value: 'dishwasher', label: 'Zmywarka' },
  { value: 'washing_machine', label: 'Pralka' },
  { value: 'dryer', label: 'Suszarka' },
  { value: 'refrigerator', label: 'Lodówka' },
  { value: 'freezer', label: 'Zamrażarka' },
  { value: 'oven', label: 'Piekarnik' },
  { value: 'microwave', label: 'Mikrofalówka' },
  { value: 'stove', label: 'Kuchenka' },
  { value: 'hood', label: 'Okap' },
  { value: 'air_conditioning', label: 'Klimatyzacja' },
];

export const AVAILABLE_SECURITY_OPTIONS = [
  { value: 'alarm', label: 'Alarm' },
  { value: 'monitoring', label: 'Monitoring' },
  { value: 'security_guard', label: 'Ochrona' },
  { value: 'intercom', label: 'Domofon' },
  { value: 'closed_circuit', label: 'Osiedle zamknięte' },
  { value: 'fence', label: 'Ogrodzenie' },
  { value: 'security_doors', label: 'Drzwi antywłamaniowe' },
  { value: 'roller_shutters', label: 'Rolety antywłamaniowe' },
];

export const AVAILABLE_INTENDED_USE_OPTIONS = [
  { value: 'residential', label: 'Mieszkaniowe' },
  { value: 'commercial', label: 'Komercyjne' },
  { value: 'office', label: 'Biurowe' },
  { value: 'retail', label: 'Handlowe' },
  { value: 'service', label: 'Usługowe' },
  { value: 'warehouse', label: 'Magazynowe' },
  { value: 'industrial', label: 'Przemysłowe' },
  { value: 'agricultural', label: 'Rolnicze' },
];

export const AVAILABLE_TYPE_OF_ENTRANCE_OPTIONS = [
  { value: 'ground_floor', label: 'Parter' },
  { value: 'stairs', label: 'Schody' },
  { value: 'elevator', label: 'Winda' },
  { value: 'ramp', label: 'Podjazd' },
  { value: 'separate_entrance', label: 'Osobne wejście' },
  { value: 'shared_entrance', label: 'Wspólne wejście' },
];

export const ADDITIONAL_FEATURES_OPTIONS = [
  { value: 'balcony', label: 'Balkon' },
  { value: 'terrace', label: 'Taras' },
  { value: 'garden', label: 'Ogród' },
  { value: 'garage', label: 'Garaż' },
  { value: 'parking', label: 'Miejsce parkingowe' },
  { value: 'basement', label: 'Piwnica' },
  { value: 'attic', label: 'Strych' },
  { value: 'fireplace', label: 'Kominek' },
  { value: 'swimming_pool', label: 'Basen' },
  { value: 'sauna', label: 'Sauna' },
  { value: 'gym', label: 'Siłownia' },
  { value: 'playground', label: 'Plac zabaw' },
  { value: 'elevator', label: 'Winda' },
  { value: 'air_conditioning', label: 'Klimatyzacja' },
  { value: 'furnished', label: 'Umeblowane' },
  { value: 'pets_allowed', label: 'Zwierzęta dozwolone' },
];

// Single select options
export const HEATING_TYPE_OPTIONS = [
  { value: 'central', label: 'Centralne' },
  { value: 'gas', label: 'Gazowe' },
  { value: 'electric', label: 'Elektryczne' },
  { value: 'oil', label: 'Olejowe' },
  { value: 'coal', label: 'Węglowe' },
  { value: 'heat_pump', label: 'Pompa ciepła' },
  { value: 'solar', label: 'Solarne' },
  { value: 'fireplace', label: 'Kominkowe' },
  { value: 'other', label: 'Inne' },
];

export const BUILDING_MATERIAL_OPTIONS = [
  { value: 'brick', label: 'Cegła' },
  { value: 'concrete', label: 'Beton' },
  { value: 'wood', label: 'Drewno' },
  { value: 'steel', label: 'Stal' },
  { value: 'stone', label: 'Kamień' },
  { value: 'prefab', label: 'Prefabrykowany' },
  { value: 'mixed', label: 'Mieszany' },
  { value: 'other', label: 'Inny' },
];

export const STANDARD_OF_FINISH_OPTIONS = [
  { value: 'high', label: 'Wysoki' },
  { value: 'medium', label: 'Średni' },
  { value: 'basic', label: 'Podstawowy' },
  { value: 'raw', label: 'Stan surowy' },
  { value: 'to_renovation', label: 'Do remontu' },
];

export const FORM_OF_OWNERSHIP_OPTIONS = [
  { value: 'full_ownership', label: 'Własność' },
  { value: 'cooperative', label: 'Spółdzielcze' },
  { value: 'municipal', label: 'Komunalne' },
  { value: 'company', label: 'Firmowe' },
  { value: 'lease', label: 'Dzierżawa' },
  { value: 'rent', label: 'Najem' },
];

export const MARKET_OPTIONS = [
  { value: 'primary', label: 'Rynek pierwotny' },
  { value: 'secondary', label: 'Rynek wtórny' },
];

export const SELLER_TYPE_OPTIONS = [
  { value: 'developer', label: 'Deweloper' },
  { value: 'owner', label: 'Właściciel' },
  { value: 'agency', label: 'Agencja' },
  { value: 'bank', label: 'Bank' },
  { value: 'company', label: 'Firma' },
];

export const TYPE_OF_BUILDING_OPTIONS = [
  { value: 'apartment_building', label: 'Budynek mieszkalny' },
  { value: 'single_family_house', label: 'Dom jednorodzinny' },
  { value: 'duplex', label: 'Bliźniak' },
  { value: 'terraced_house', label: 'Dom szeregowy' },
  { value: 'office_building', label: 'Budynek biurowy' },
  { value: 'commercial_building', label: 'Budynek handlowy' },
  { value: 'warehouse', label: 'Magazyn' },
  { value: 'industrial_building', label: 'Budynek przemysłowy' },
  { value: 'mixed_use', label: 'Budynek mieszany' },
  { value: 'other', label: 'Inny' },
];

export const WINDOWS_TYPE_OPTIONS = [
  { value: 'pvc', label: 'PVC' },
  { value: 'wood', label: 'Drewniane' },
  { value: 'aluminum', label: 'Aluminiowe' },
  { value: 'mixed', label: 'Mieszane' },
  { value: 'other', label: 'Inne' },
];

export const ROOF_TYPE_OPTIONS = [
  { value: 'flat', label: 'Płaski' },
  { value: 'pitched', label: 'Skośny' },
  { value: 'gable', label: 'Dwuspadowy' },
  { value: 'hip', label: 'Czterospadowy' },
  { value: 'mansard', label: 'Mansardowy' },
  { value: 'other', label: 'Inny' },
];

export const TYPE_OF_LAND_OPTIONS = [
  { value: 'urban', label: 'Miejska' },
  { value: 'suburban', label: 'Podmiejska' },
  { value: 'rural', label: 'Wiejska' },
  { value: 'agricultural', label: 'Rolnicza' },
  { value: 'forest', label: 'Leśna' },
  { value: 'recreational', label: 'Rekreacyjna' },
  { value: 'industrial', label: 'Przemysłowa' },
  { value: 'commercial', label: 'Komercyjna' },
];
