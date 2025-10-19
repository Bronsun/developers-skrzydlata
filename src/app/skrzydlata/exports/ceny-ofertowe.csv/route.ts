import { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const INVESTMENT_NAME = 'Skrzydlata';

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

  const parts = address.split(',').map(p => p.trim());
  
  let street = '';
  let building_number = '';
  let apartment_number = '';
  let postal_code = '';
  let city = '';
  
  if (parts.length >= 2) {
    const streetPart = parts[0];
    const streetMatch = streetPart.match(/^(.+?)\s+(\d+(?:\/\d+)?)(?:\s+(?:m\.?\s*)?(\d+))?$/);
    if (streetMatch) {
      street = streetMatch[1];
      building_number = streetMatch[2];
      apartment_number = streetMatch[3] || '';
    } else {
      street = streetPart;
    }
    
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

  // Hardcoded company info for EDU MONIKA BUDRYN
  const company = {
    name: 'EDU MONIKA BUDRYN',
    legal_form: 'indywidualna działalność gospodarcza',
    krs_number: '',
    ceidg_number: '',
    nip_number: '7261000988',
    regon_number: '470861761',
    contact_phone: '502 532 859',
    contact_email: 'biuro@bud-haus.com.pl',
    fax_number: '',
    website_url: 'https://bud-haus.com.pl/skrzydlata',
    voivodeship: 'łódzkie',
    county: 'Łódź',
    municipality: 'Łódź',
    city: 'Łódź',
    street: 'ul. Orzeszkowej',
    building_number: '42',
    apartment_number: '3',
    postal_code: '91-479'
  };

  // Get properties filtered by investment name
  const { data: properties, error: propError } = await supabase
    .from('properties')
    .select(`
      *,
      investments!inner (
        name,
        sales_office_address
      )
    `)
    .eq('investments.name', INVESTMENT_NAME);
    
  if (propError) {
    return new Response('Error fetching properties', { status: 500 });
  }

  const { data: costs, error: costError } = await supabase
    .from('property_additional_costs')
    .select('*');
  if (costError) {
    return new Response('Error fetching costs', { status: 500 });
  }

  let priceHistory = [];
  if (date) {
    const { data: history, error: histError } = await supabase
      .from('property_price_history')
      .select('*')
      .gte('change_date', date + ' 00:00:00')
      .lte('change_date', date + ' 23:59:59');
    if (!histError && history) priceHistory = history;
  }

  const lastUpdateMap: Record<string, string> = {};
  priceHistory.forEach((h: any) => {
    lastUpdateMap[h.property_id] = h.change_date;
  });

  let rows = [columns.join('\t')];
  for (const prop of properties) {
    const propCosts = costs.filter(c => c.property_id === prop.id);
    const investment = prop.investments;
    const salesAddress = investment?.sales_office_address || '';
    const parsedSalesAddress = parseAddress(salesAddress);
    
    if (propCosts.length === 0) {
      rows.push([
        csvEscape(company.name),
        csvEscape(company.legal_form),
        csvEscape(company.krs_number),
        csvEscape(company.ceidg_number),
        csvEscape(company.nip_number),
        csvEscape(company.regon_number),
        csvEscape(company.contact_phone),
        csvEscape(company.contact_email),
        csvEscape(company.fax_number),
        csvEscape(company.website_url),
        csvEscape(company.voivodeship),
        csvEscape(company.county),
        csvEscape(company.municipality),
        csvEscape(company.city),
        csvEscape(company.street),
        csvEscape(company.building_number),
        csvEscape(company.apartment_number),
        csvEscape(company.postal_code),
        csvEscape(parsedSalesAddress.voivodeship),
        csvEscape(parsedSalesAddress.county),
        csvEscape(parsedSalesAddress.municipality),
        csvEscape(parsedSalesAddress.city),
        csvEscape(parsedSalesAddress.street),
        csvEscape(parsedSalesAddress.building_number),
        csvEscape(parsedSalesAddress.apartment_number),
        csvEscape(parsedSalesAddress.postal_code),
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
        '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
        csvEscape(prop.prospectus_url),
      ].join('\t'));
    } else {
      for (const cost of propCosts) {
        rows.push([
          csvEscape(company.name),
          csvEscape(company.legal_form),
          csvEscape(company.krs_number),
          csvEscape(company.ceidg_number),
          csvEscape(company.nip_number),
          csvEscape(company.regon_number),
          csvEscape(company.contact_phone),
          csvEscape(company.contact_email),
          csvEscape(company.fax_number),
          csvEscape(company.website_url),
          csvEscape(company.voivodeship),
          csvEscape(company.county),
          csvEscape(company.municipality),
          csvEscape(company.city),
          csvEscape(company.street),
          csvEscape(company.building_number),
          csvEscape(company.apartment_number),
          csvEscape(company.postal_code),
          csvEscape(parsedSalesAddress.voivodeship),
          csvEscape(parsedSalesAddress.county),
          csvEscape(parsedSalesAddress.municipality),
          csvEscape(parsedSalesAddress.city),
          csvEscape(parsedSalesAddress.street),
          csvEscape(parsedSalesAddress.building_number),
          csvEscape(parsedSalesAddress.apartment_number),
          csvEscape(parsedSalesAddress.postal_code),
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
          csvEscape(cost.name),
          csvEscape(cost.name),
          csvEscape(cost.price),
          csvEscape(formatDateOnly(lastUpdateMap[prop.id] || prop.updated_at)),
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
      'Content-Disposition': `attachment; filename="ceny-ofertowe-apartamenty-arturowek.csv"`,
    },
  });
}
