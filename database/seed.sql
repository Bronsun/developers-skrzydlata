-- Seed data for Developer Price Transparency App
-- Enhanced seed data with diverse projects and properties
-- Run this after setup.sql

-- Note: To create admin user, use: node scripts/create-admin.js
-- This will create admin@example.com with password admin123

-- ============================================================================
-- COMPANY DATA
-- ============================================================================

-- Insert company information
INSERT INTO company_info (
  id, 
  name, 
  office_address, 
  business_address, 
  contact_email, 
  contact_phone, 
  website_url
) VALUES (
  '11111111-1111-1111-1111-111111111111'::uuid,
  'Premium Properties Sp. z o.o.',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'al. Jerozolimskie 456/78, 00-002 Warszawa',
  'kontakt@premiumproperties.pl',
  '+48 22 123 45 67',
  'https://premiumproperties.pl'
) ON CONFLICT DO NOTHING;

-- Insert diverse sample investments
INSERT INTO investments (id, name, sales_office_address, prospectus_url, sales_start_date, sales_end_date, description) VALUES 
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
  'Złote Tarasy Residence',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/zlote-tarasy-prospectus.pdf',
  '2025-01-01',
  NULL,
  'Ekskluzywny kompleks mieszkaniowy w centrum Mokotowa z widokiem na Park Łazienkowski.'
),
(
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid,
  'Green Valley Gardens',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/green-valley-prospectus.pdf',
  '2024-12-01',
  NULL,
  'Ekologiczne osiedle domów jednorodzinnych w otoczeniu zieleni.'
),
(
  'cccccccc-cccc-cccc-cccc-cccccccccccc'::uuid,
  'Sky Tower Business',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/sky-tower-prospectus.pdf',
  '2025-02-01',
  NULL,
  'Nowoczesny wieżowiec biurowy z lokalami handlowymi na parterze.'
),
(
  'dddddddd-dddd-dddd-dddd-dddddddddddd'::uuid,
  'Riverside Apartments (Zakończona)',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/riverside-prospectus.pdf',
  '2024-06-01',
  '2025-01-15',
  'Apartamenty nad Wisłą - sprzedaż zakończona.'
),
(
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'::uuid,
  'Centrum Handlowe Plaza',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/plaza-prospectus.pdf',
  '2025-03-01',
  NULL,
  'Centrum handlowe z lokalami usługowymi i gastronomicznymi.'
),
(
  'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid,
  'Villa Park Konstancin',
  'ul. Marszałkowska 123/45, 00-001 Warszawa',
  'https://example.com/villa-park-prospectus.pdf',
  '2024-11-01',
  NULL,
  'Luksusowe wille w malowniczym Konstancinie-Jeziornie.'
)
ON CONFLICT (id) DO NOTHING;

-- Insert diverse sample properties
INSERT INTO properties (
  id, investment_id, identifier, name, type, description, 
  floor_area, rooms, price_total, price_per_sqm, status, market,
  city, district, street, house_number, postal_code,
  type_of_building, construction_year, floor, total_floors,
  available_from, contact_email, contact_phone, name_of_seller
) VALUES 

-- Złote Tarasy Residence - Mieszkania
(
  '00000001-0001-0001-0001-000000000001'::uuid, 
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
  'ZTR-A-001',
  'Apartament 2-pokojowy z balkonem',
  'mieszkanie',
  'Przestronny apartament z widokiem na park, balkon 8m², wysokiej klasy wykończenie.',
  45.5, 2, 950000, 20879, 'available', 'primary',
  'Warszawa', 'Mokotów', 'ul. Puławska', '123', '02-595',
  'apartamentowiec', 2025, 3, 8,
  '2025-06-01', 'sprzedaz@premiumproperties.pl', '+48 22 123 45 67', 'Anna Kowalska'
),
(
  '00000001-0001-0001-0001-000000000002'::uuid, 
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
  'ZTR-A-015',
  'Luksusowy penthouse',
  'mieszkanie',
  'Penthouse na ostatnim piętrze z tarasem 45m² i panoramicznym widokiem na Warszawę.',
  120.8, 4, 2850000, 23592, 'reserved', 'primary',
  'Warszawa', 'Mokotów', 'ul. Puławska', '123', '02-595',
  'apartamentowiec', 2025, 8, 8,
  '2025-06-01', 'sprzedaz@premiumproperties.pl', '+48 22 123 45 67', 'Anna Kowalska'
),
(
  '00000001-0001-0001-0001-000000000003'::uuid, 
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
  'ZTR-B-022',
  'Studio z aneksem kuchennym',
  'mieszkanie',
  'Kompaktowe studio idealne dla singla lub studenta, w pełni wyposażone.',
  28.2, 1, 620000, 21986, 'available', 'primary',
  'Warszawa', 'Mokotów', 'ul. Puławska', '125', '02-595',
  'apartamentowiec', 2025, 2, 6,
  '2025-05-15', 'sprzedaz@premiumproperties.pl', '+48 22 123 45 67', 'Anna Kowalska'
),

-- Green Valley Gardens - Domy
(
  '00000002-0002-0002-0002-000000000001'::uuid, 
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid,
  'GVG-H-001',
  'Dom energooszczędny z ogrodem',
  'dom',
  'Nowoczesny dom pasywny z pompą ciepła, ogród 400m², garaż na 2 samochody.',
  185.5, 5, 1850000, 9973, 'available', 'primary',
  'Warszawa', 'Wilanów', 'ul. Klimczaka', '45', '02-797',
  'dom jednorodzinny', 2025, 0, 2,
  '2025-08-01', 'wilanow@premiumproperties.pl', '+48 22 234 56 78', 'Piotr Nowak'
),
(
  '00000002-0002-0002-0002-000000000002'::uuid, 
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid,
  'GVG-H-007',
  'Willa z basenem',
  'dom',
  'Luksusowa willa z basenem zewnętrznym, sauną i domowym SPA.',
  280.0, 6, 3200000, 11429, 'sold', 'primary',
  'Warszawa', 'Wilanów', 'ul. Klimczaka', '52', '02-797',
  'willa', 2025, 0, 3,
  '2025-07-01', 'wilanow@premiumproperties.pl', '+48 22 234 56 78', 'Piotr Nowak'
),

-- Sky Tower Business - Lokale użytkowe
(
  '00000003-0003-0003-0003-000000000001'::uuid, 
  'cccccccc-cccc-cccc-cccc-cccccccccccc'::uuid,
  'STB-L-P01',
  'Lokal handlowy na parterze',
  'lokal',
  'Przestronny lokal handlowy z dużymi witrynami, idealne dla sklepu lub restauracji.',
  95.0, NULL, 1450000, 15263, 'available', 'primary',
  'Warszawa', 'Wola', 'ul. Prymasa Tysiąclecia', '76', '01-424',
  'biurowiec', 2025, 0, 25,
  '2025-09-01', 'biuro@premiumproperties.pl', '+48 22 345 67 89', 'Katarzyna Wiśniewska'
),
(
  '00000003-0003-0003-0003-000000000002'::uuid, 
  'cccccccc-cccc-cccc-cccc-cccccccccccc'::uuid,
  'STB-B-1205',
  'Biuro z widokiem na centrum',
  'lokal',
  'Nowoczesne biuro na 12 piętrze z panoramicznym widokiem na centrum Warszawy.',
  156.5, NULL, 2850000, 18210, 'reserved', 'primary',
  'Warszawa', 'Wola', 'ul. Prymasa Tysiąclecia', '76', '01-424',
  'biurowiec', 2025, 12, 25,
  '2025-10-01', 'biuro@premiumproperties.pl', '+48 22 345 67 89', 'Katarzyna Wiśniewska'
),

-- Riverside Apartments - Sprzedane (dla historii)
(
  '00000004-0004-0004-0004-000000000001'::uuid, 
  'dddddddd-dddd-dddd-dddd-dddddddddddd'::uuid,
  'RSA-A-310',
  'Apartament nad Wisłą - SPRZEDANY',
  'mieszkanie',
  'Apartament z bezpośrednim widokiem na Wisłę, 2 balkony.',
  78.3, 3, 1180000, 15071, 'sold', 'primary',
  'Warszawa', 'Praga-Południe', 'ul. Wybrzeże Gdyńskie', '2', '03-520',
  'apartamentowiec', 2024, 4, 12,
  '2024-12-01', 'sprzedaz@premiumproperties.pl', '+48 22 123 45 67', 'Marcin Lewandowski'
),

-- Centrum Handlowe Plaza - Lokale
(
  '00000005-0005-0005-0005-000000000001'::uuid, 
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'::uuid,
  'CHP-R-025',
  'Lokal gastronomiczny z tarasem',
  'lokal',
  'Lokal gastronomiczny z kuchnią przemysłową i tarasem na 50 osób.',
  180.0, NULL, 2200000, 12222, 'available', 'primary',
  'Warszawa', 'Bemowo', 'ul. Połczyńska', '4', '01-378',
  'centrum handlowe', 2025, 1, 3,
  '2025-11-01', 'plaza@premiumproperties.pl', '+48 22 456 78 90', 'Joanna Dąbrowska'
),

-- Villa Park Konstancin - Luksusowe wille
(
  '00000006-0006-0006-0006-000000000001'::uuid, 
  'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid,
  'VPK-V-001',
  'Willa z prywatnym jeziorem',
  'dom',
  'Ekskluzywna willa z dostępem do prywatnego jeziora, własną przystanią i domkiem gościnnym.',
  420.0, 8, 8500000, 20238, 'available', 'luxury',
  'Konstancin-Jeziorna', 'Konstancin', 'ul. Wilanowska', '156', '05-520',
  'willa', 2025, 0, 3,
  '2025-12-01', 'konstancin@premiumproperties.pl', '+48 22 567 89 01', 'Robert Kowalczyk'
),

-- Dodatkowe nieruchomości bez przypisania do projektu (standalone)
(
  '00000007-0007-0007-0007-000000000001'::uuid, 
  NULL, -- Bez projektu
  'IND-G-001',
  'Garaż podziemny w centrum',
  'garaz',
  'Garaż podziemny z systemem wentylacji, w centrum Warszawy.',
  18.0, NULL, 85000, 4722, 'available', 'secondary',
  'Warszawa', 'Śródmieście', 'ul. Nowy Świat', '15', '00-029',
  'garaż podziemny', 2020, -1, NULL,
  '2025-02-01', 'garaz@premiumproperties.pl', '+48 22 678 90 12', 'Tomasz Zieliński'
),
(
  '00000008-0008-0008-0008-000000000001'::uuid, 
  NULL, -- Bez projektu
  'IND-L-002',
  'Działka budowlana z pozwoleniem',
  'dzialka',
  'Działka budowlana z pozwoleniem na budowę domu jednorodzinnego, media na granicy.',
  1200.0, NULL, 450000, 375, 'available', 'primary',
  'Warszawa', 'Ursynów', 'ul. Stryjeńskich', '89', '02-791',
  'działka budowlana', NULL, NULL, NULL,
  '2025-03-01', 'dzialki@premiumproperties.pl', '+48 22 789 01 23', 'Magdalena Krawczyk'
),
(
  '00000009-0009-0009-0009-000000000001'::uuid, 
  NULL, -- Bez projektu
  'IND-P-003',
  'Pokój w kamienicy na Starówce',
  'pokoj',
  'Klimatyczny pokój w zabytkowej kamienicy na Starym Mieście, idealne dla studentów.',
  22.5, 1, 320000, 14222, 'reserved', 'secondary',
  'Warszawa', 'Stare Miasto', 'ul. Piwna', '12', '00-265',
  'kamienica', 1890, 2, 4,
  '2025-02-15', 'pokoje@premiumproperties.pl', '+48 22 890 12 34', 'Paweł Majewski'
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample additional costs for properties
INSERT INTO property_additional_costs (property_id, name, price) VALUES 
-- Złote Tarasy Residence
('00000001-0001-0001-0001-000000000001'::uuid, 'Miejsce parkingowe', 45000),
('00000001-0001-0001-0001-000000000001'::uuid, 'Komórka lokatorska', 25000),
('00000001-0001-0001-0001-000000000002'::uuid, 'Miejsce parkingowe', 65000),
('00000001-0001-0001-0001-000000000002'::uuid, 'Komórka lokatorska', 35000),
('00000001-0001-0001-0001-000000000002'::uuid, 'Instalacja klimatyzacji', 15000),

-- Green Valley Gardens
('00000002-0002-0002-0002-000000000001'::uuid, 'Garaż dwustanowiskowy', 120000),
('00000002-0002-0002-0002-000000000001'::uuid, 'Altana ogrodowa', 35000),
('00000002-0002-0002-0002-000000000001'::uuid, 'System alarmowy', 12000),
('00000002-0002-0002-0002-000000000002'::uuid, 'Basen z podgrzewaniem', 180000),
('00000002-0002-0002-0002-000000000002'::uuid, 'Sauna fińska', 85000),

-- Sky Tower Business
('00000003-0003-0003-0003-000000000001'::uuid, 'Wyposażenie gastronomiczne', 95000),
('00000003-0003-0003-0003-000000000001'::uuid, 'System wentylacji', 45000),
('00000003-0003-0003-0003-000000000002'::uuid, 'Meble biurowe premium', 65000),
('00000003-0003-0003-0003-000000000002'::uuid, 'System konferencyjny', 25000),

-- Villa Park Konstancin
('00000006-0006-0006-0006-000000000001'::uuid, 'Domek gościnny', 350000),
('00000006-0006-0006-0006-000000000001'::uuid, 'Prywatna przystań', 180000),
('00000006-0006-0006-0006-000000000001'::uuid, 'System smart home', 85000),
('00000006-0006-0006-0006-000000000001'::uuid, 'Ogrodzenie i brama automatyczna', 65000),

-- Standalone properties
('00000007-0007-0007-0007-000000000001'::uuid, 'Instalacja elektryczna 230V', 3500),
('00000008-0008-0008-0008-000000000001'::uuid, 'Projekt domu', 15000),
('00000008-0008-0008-0008-000000000001'::uuid, 'Przyłącze mediów', 25000)
ON CONFLICT DO NOTHING;

-- Final comment
-- This seed provides a comprehensive dataset with:
-- - Business data only (use create-admin.js script for admin user)
-- - 6 diverse projects (residential, commercial, luxury)
-- - Various property types (apartments, houses, offices, retail, garage, land, room)
-- - Different statuses (available, reserved, sold)
-- - Properties with and without project assignment
-- - Realistic pricing and Polish addresses
-- - Additional costs for premium features
-- - NULL values for rooms where appropriate (garage, land)
