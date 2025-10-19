import { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const INVESTMENT_NAME = 'Słoneczne Siedlisko';

function csvEscape(str: string) {
  if (str == null) return '';
  str = String(str);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function formatDateOnly(dateString: string): string {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  } catch {
    return '';
  }
}

function parseAddress(address: string) {
  if (!address) return {
    voivodeship: '',
    county: '',
    municipality: '',
    city: '',
    street: '',
    building_number: '',
    apartment_number: '',
    postal_code: ''
  };

  // Parse address format like "UL. ELIZY ORZESZKOWEJ 42, 91-479 ŁÓDŹ"
  const parts = address.split(',').map(p => p.trim());
  
  let street = '';
  let building_number = '';
  let apartment_number = '';
  let postal_code = '';
  let city = '';
  
  if (parts.length >= 2) {
    // First part contains street and building number
    const streetPart = parts[0];
    const streetMatch = streetPart.match(/^(.+?)\s+(\d+(?:\/\d+)?)(?:\s+(?:m\.?\s*)?(\d+))?$/);
    if (streetMatch) {
      street = streetMatch[1];
      building_number = streetMatch[2];
      apartment_number = streetMatch[3] || '';
    } else {
      street = streetPart;
    }
    
    // Second part contains postal code and city
    const locationPart = parts[1];
    const locationMatch = locationPart.match(/^(\d{2}-\d{3})\s+(.+)$/);
    if (locationMatch) {
      postal_code = locationMatch[1];
      city = locationMatch[2];
    } else {
      city = locationPart;
    }
  }
  
  return {
    voivodeship: city.toLowerCase().includes('łódź') ? 'łódzkie' : '',
    county: city,
    municipality: city,
    city: city,
    street: street,
    building_number: building_number,
    apartment_number: apartment_number,
    postal_code: postal_code
  };
}

// Official dane.gov.pl CSV columns (in order)
const columns = [
  'Nazwa dewelopera',
  'Forma prawna dewelopera',
  'Nr KRS',
  'Nr wpisu do CEiDG',
  'Nr NIP',
  'Nr REGON',
  'Nr telefonu',
  'Adres poczty elektronicznej',
  'Nr faxu',
  'Adres strony internetowej dewelopera',
  'Województwo adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Powiat adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Gmina adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Miejscowość adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Ulica adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Nr nieruchomości adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Nr lokalu adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Kod pocztowy adresu siedziby/głównego miejsca wykonywania działalności gospodarczej dewelopera',
  'Województwo adresu lokalu, w którym prowadzona jest sprzedaż',
  'Powiat adresu lokalu, w którym prowadzona jest sprzedaż',
  'Gmina adresu lokalu, w którym prowadzona jest sprzedaż',
  'Miejscowość adresu lokalu, w którym prowadzona jest sprzedaż',
  'Ulica adresu lokalu, w którym prowadzona jest sprzedaż',
  'Nr nieruchomości adresu lokalu, w którym prowadzona jest sprzedaż',
  'Nr lokalu adresu lokalu, w którym prowadzona jest sprzedaż',
  'Kod pocztowy adresu lokalu, w którym prowadzona jest sprzedaż',
  'Dodatkowe lokalizacje, w których prowadzona jest sprzedaż',
  'Sposób kontaktu nabywcy z deweloperem',
  'Województwo lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Powiat lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Gmina lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Miejscowość lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Ulica lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Nr nieruchomości lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Kod pocztowy lokalizacji przedsięwzięcia deweloperskiego lub zadania inwestycyjnego',
  'Rodzaj nieruchomości: lokal mieszkalny, dom jednorodzinny',
  'Nr lokalu lub domu jednorodzinnego nadany przez dewelopera',
  'Cena m 2 powierzchni użytkowej lokalu mieszkalnego / domu jednorodzinnego [zł]',
  'Data od której cena obowiązuje cena m 2 powierzchni użytkowej lokalu mieszkalnego / domu jednorodzinnego',
  'Cena lokalu mieszkalnego lub domu jednorodzinnego będących przedmiotem umowy stanowiąca iloczyn ceny m2 oraz powierzchni [zł]',
  'Data od której cena obowiązuje cena lokalu mieszkalnego lub domu jednorodzinnego będących przedmiotem umowy stanowiąca iloczyn ceny m2 oraz powierzchni',
  'Cena lokalu mieszkalnego lub domu jednorodzinnego uwzględniająca cenę lokalu stanowiącą iloczyn powierzchni oraz metrażu i innych składowych ceny, o których mowa w art. 19a ust. 1 pkt 1), 2) lub 3) [zł]',
  'Data od której obowiązuje cena lokalu mieszkalnego lub domu jednorodzinnego uwzględniająca cenę lokalu stanowiącą iloczyn powierzchni oraz metrażu i innych składowych ceny, o których mowa w art. 19a ust. 1 pkt 1), 2) lub 3)',
  'Rodzaj części nieruchomości będących przedmiotem umowy',
  'Oznaczenie części nieruchomości nadane przez dewelopera',
  'Cena części nieruchomości, będących przedmiotem umowy [zł]',
  'Data od której obowiązuje cena części nieruchomości, będących przedmiotem umowy',
  'Rodzaj pomieszczeń przynależnych, o których mowa w art. 2 ust. 4 ustawy z dnia 24 czerwca 1994 r. o własności lokali',
  'Oznaczenie pomieszczeń przynależnych, o których mowa w art. 2 ust. 4 ustawy z dnia 24 czerwca 1994 r. o własności lokali',
  'Wyszczególnienie cen pomieszczeń przynależnych, o których mowa w art. 2 ust. 4 ustawy z dnia 24 czerwca 1994 r. o własności lokali [zł]',
  'Data od której obowiązuje cena wyszczególnionych pomieszczeń przynależnych, o których mowa w art. 2 ust. 4 ustawy z dnia 24 czerwca 1994 r. o własności lokali',
  'Wyszczególnienie praw niezbędnych do korzystania z lokalu mieszkalnego lub domu jednorodzinnego',
  'Wartość praw niezbędnych do korzystania z lokalu mieszkalnego lub domu jednorodzinnego [zł]',
  'Data od której obowiązuje cena wartości praw niezbędnych do korzystania z lokalu mieszkalnego lub domu jednorodzinnego',
  'Wyszczególnienie rodzajów innych świadczeń pieniężnych, które nabywca zobowiązany jest spełnić na rzecz dewelopera w wykonaniu umowy przenoszącej własność',
  'Wartość innych świadczeń pieniężnych, które nabywca zobowiązany jest spełnić na rzecz dewelopera w wykonaniu umowy przenoszącej własność [zł]',
  'Data od której obowiązuje cena wartości innych świadczeń pieniężnych, które nabywca zobowiązany jest spełnić na rzecz dewelopera w wykonaniu umowy przenoszącej własność',
  'Adres strony internetowej, pod którym dostępny jest prospekt informacyjny',
];

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const date = url.searchParams.get('date');


  // Get company info (developer)
  const { data: company, error: companyError } = await supabase
    .from('company_info')
    .select('*')
    .single();
  if (companyError) {
    return new Response('Error fetching company info', { status: 500 });
  }

  // Get all properties with their investments and additional costs
  const { data: properties, error: propError } = await supabase
    .from('properties')
    .select(`
      *,
      investments (
        name,
        sales_office_address
      )
    `)
    .eq('investments.name', INVESTMENT_NAME);
  if (propError) {
    return new Response('Error fetching properties', { status: 500 });
  }

  // Get all additional costs
  const { data: costs, error: costError } = await supabase
    .from('property_additional_costs')
    .select('*');
  if (costError) {
    return new Response('Error fetching costs', { status: 500 });
  }

  // Get price history for the requested date
  let priceHistory = [];
  if (date) {
    const { data: history, error: histError } = await supabase
      .from('property_price_history')
      .select('*')
      .gte('change_date', date + ' 00:00:00')
      .lte('change_date', date + ' 23:59:59');
    if (!histError && history) priceHistory = history;
  }

  // Map propertyId to last price update
  const lastUpdateMap: Record<string, string> = {};
  priceHistory.forEach((h: any) => {
    lastUpdateMap[h.property_id] = h.change_date;
  });


  // Build CSV rows
  let rows = [columns.join('\t')];
  for (const prop of properties) {
    const propCosts = costs.filter(c => c.property_id === prop.id);
    
    // Parse sales office address from investment if available
    const investment = prop.investments;
    const salesAddress = investment?.sales_office_address || '';
    const parsedSalesAddress = parseAddress(salesAddress);
    
    // If no costs, output one row
    if (propCosts.length === 0) {
      rows.push([
        csvEscape(company.name), // Nazwa dewelopera
        csvEscape(company.legal_form || 'spółka z ograniczoną odpowiedzialnością'), // Forma prawna dewelopera
        csvEscape(company.krs_number || '0001111706'), // Nr KRS
        csvEscape(company.ceidg_number || ''), // Nr wpisu do CEiDG
        csvEscape(company.nip_number || '7262706012'), // Nr NIP
        csvEscape(company.regon_number || '528931209'), // Nr REGON
        csvEscape(company.contact_phone), // Nr telefonu
        csvEscape(company.contact_email), // Adres poczty elektronicznej
        csvEscape(company.fax_number || ''), // Nr faxu
        csvEscape(company.website_url), // Adres strony internetowej dewelopera
        csvEscape(company.voivodeship || 'łódzkie'), // Województwo adresu siedziby dewelopera
        csvEscape(company.county || 'Łódź'), // Powiat adresu siedziby dewelopera
        csvEscape(company.municipality || 'Łódź'), // Gmina adresu siedziby dewelopera
        csvEscape(company.city || 'Łódź'), // Miejscowość adresu siedziby dewelopera
        csvEscape(company.street || 'UL. ELIZY ORZESZKOWEJ'), // Ulica adresu siedziby dewelopera
        csvEscape(company.building_number || '42'), // Nr nieruchomości adresu siedziby dewelopera
        csvEscape(company.apartment_number || ''), // Nr lokalu adresu siedziby dewelopera
        csvEscape(company.postal_code || '91-479'), // Kod pocztowy adresu siedziby dewelopera
        csvEscape(parsedSalesAddress.voivodeship), // Województwo adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.county), // Powiat adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.municipality), // Gmina adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.city), // Miejscowość adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.street), // Ulica adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.building_number), // Nr nieruchomości adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.apartment_number), // Nr lokalu adresu lokalu sprzedaży
        csvEscape(parsedSalesAddress.postal_code), // Kod pocztowy adresu lokalu sprzedaży
        '', // Dodatkowe lokalizacje
        '', // Sposób kontaktu
        csvEscape(prop.city), // Województwo lokalizacji inwestycji (using city as placeholder)
        csvEscape(prop.district), // Powiat lokalizacji inwestycji
        '', // Gmina lokalizacji inwestycji
        csvEscape(prop.city), // Miejscowość lokalizacji inwestycji
        csvEscape(prop.street), // Ulica lokalizacji inwestycji
        csvEscape(prop.house_number), // Nr nieruchomości lokalizacji inwestycji
        csvEscape(prop.postal_code), // Kod pocztowy lokalizacji inwestycji
        csvEscape(prop.type), // Rodzaj nieruchomości
        csvEscape(prop.identifier), // Nr lokalu/domu
        csvEscape(prop.price_per_sqm), // Cena m2
        csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)), // Data od której cena obowiązuje m2
        csvEscape(prop.price_total), // Cena lokalu
        csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)), // Data od której cena obowiązuje cena lokalu
        '', // Cena uwzględniająca inne składowe
        '', // Data od której obowiązuje cena uwzględniająca inne składowe
        '', // Rodzaj części nieruchomości
        '', // Oznaczenie części nieruchomości
        '', // Cena części nieruchomości
        '', // Data od której obowiązuje cena części nieruchomości
        '', // Rodzaj pomieszczeń przynależnych
        '', // Oznaczenie pomieszczeń przynależnych
        '', // Wyszczególnienie cen pomieszczeń przynależnych
        '', // Data od której obowiązuje cena pomieszczeń przynależnych
        '', // Wyszczególnienie praw niezbędnych
        '', // Wartość praw niezbędnych
        '', // Data od której obowiązuje cena praw niezbędnych
        '', // Wyszczególnienie innych świadczeń pieniężnych
        '', // Wartość innych świadczeń pieniężnych
        '', // Data od której obowiązuje cena innych świadczeń
        csvEscape(prop.prospectus_url), // Adres strony z prospektem
      ].join('\t'));
      
    } else {
      for (const cost of propCosts) {
        rows.push([
          csvEscape(company.name),
          csvEscape(company.legal_form || 'spółka z ograniczoną odpowiedzialnością'), // Forma prawna dewelopera
          csvEscape(company.krs_number || '0001111706'), // Nr KRS
          csvEscape(company.ceidg_number || ''), // Nr wpisu do CEiDG
          csvEscape(company.nip_number || '7262706012'), // Nr NIP
          csvEscape(company.regon_number || '528931209'), // Nr REGON
          csvEscape(company.contact_phone),
          csvEscape(company.contact_email),
          csvEscape(company.fax_number || ''),
          csvEscape(company.website_url),
          csvEscape(company.voivodeship || 'łódzkie'), // Województwo adresu siedziby dewelopera
          csvEscape(company.county || 'Łódź'), // Powiat adresu siedziby dewelopera
          csvEscape(company.municipality || 'Łódź'), // Gmina adresu siedziby dewelopera
          csvEscape(company.city || 'Łódź'), // Miejscowość adresu siedziby dewelopera
          csvEscape(company.street || 'UL. ELIZY ORZESZKOWEJ'), // Ulica adresu siedziby dewelopera
          csvEscape(company.building_number || '42'), // Nr nieruchomości adresu siedziby dewelopera
          csvEscape(company.apartment_number || ''), // Nr lokalu adresu siedziby dewelopera
          csvEscape(company.postal_code || '91-479'), // Kod pocztowy adresu siedziby dewelopera
          csvEscape(parsedSalesAddress.voivodeship), // Województwo adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.county), // Powiat adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.municipality), // Gmina adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.city), // Miejscowość adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.street), // Ulica adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.building_number), // Nr nieruchomości adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.apartment_number), // Nr lokalu adresu lokalu sprzedaży
          csvEscape(parsedSalesAddress.postal_code), // Kod pocztowy adresu lokalu sprzedaży
          '', '',
          csvEscape(prop.city),
          csvEscape(prop.district),
          '',
          csvEscape(prop.city),
          csvEscape(prop.street),
          csvEscape(prop.house_number),
          csvEscape(prop.postal_code),
          csvEscape(prop.type),
          csvEscape(prop.identifier),
          csvEscape(prop.price_per_sqm),
          csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)),
          csvEscape(prop.price_total),
          csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)),
          '', '',
          csvEscape(cost.name), // Rodzaj części nieruchomości
          csvEscape(cost.name), // Oznaczenie części nieruchomości
          csvEscape(cost.price), // Cena części nieruchomości
          csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)), // Data od której obowiązuje cena części
          '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
          csvEscape(prop.prospectus_url),
        ].join('\t'));
      }
    }
  }

  const csv = rows.join('\n');
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=UTF-8',
      'Cache-Control': 'no-store, max-age=0',
      'Content-Disposition': `attachment; filename="ceny-ofertowe.csv"`,
    },
  });
}
