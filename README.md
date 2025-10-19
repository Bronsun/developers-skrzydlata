
# Developer Price Transparency App

System transparentności cen deweloperskich zgodny z Ustawą z 2025 roku o jawności cen deweloperów.


## 🏗️ Wymagania prawne

Zgodnie z ustawą obowiązującą od 11 lipca 2025 roku, deweloperzy muszą:

- **Dedykowana strona internetowa**: Prowadzić odrębną stronę dla każdego projektu deweloperskiego
- **Pełna transparentność cen**: Wyświetlać ceny za m², ceny całkowite brutto, koszty dodatkowe i opłaty obowiązkowe
- **Historia zmian**: Zachować i udostępnić publicznie pełną historię zmian cenowych
- **Raportowanie**: Codzienne przekazywanie danych do portalu dane.gov.pl

## 🚀 Szybki start

### Wymagania wstępne

1. **Zainstaluj Node.js** (wersja 18 lub nowsza)
   - Pobierz z [nodejs.org](https://nodejs.org/)
   - Sprawdź instalację: `node --version`

2. **Utwórz projekt Supabase**
   - Przejdź do [supabase.com](https://supabase.com)
   - Utwórz nowy projekt
   - Skopiuj URL projektu i klucz API

### Instalacja

1. **Zainstaluj zależności**
   ```bash
   npm install
   ```

2. **Skonfiguruj zmienne środowiskowe**
   ```bash
   cp .env.example .env.local
   ```
   
   Edytuj `.env.local` i uzupełnij:
   ```
   NEXT_PUBLIC_SUPABASE_URL=twój_url_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=twój_klucz_anon_supabase
   ```

3. **Uruchom serwer deweloperski**
   ```bash
   npm run dev
   ```

4. **Otwórz aplikację**
   - Przejdź do [http://localhost:3000](http://localhost:3000)

## 🗄️ Konfiguracja bazy danych

### Utworzenie tabel w Supabase

Przejdź do SQL Editor w panelu Supabase i uruchom:

```sql
-- Enable RLS
ALTER DATABASE postgres SET row_security = on;

-- Developers table
CREATE TABLE developers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  office_address TEXT NOT NULL,
  business_address TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  developer_id UUID REFERENCES developers(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  sales_office_address TEXT NOT NULL,
  prospectus_url TEXT,
  sales_start_date DATE NOT NULL,
  sales_end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Units table
CREATE TABLE units (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  identifier TEXT NOT NULL,
  type TEXT NOT NULL,
  floor_area DECIMAL(8,2) NOT NULL,
  rooms INTEGER NOT NULL,
  price_total DECIMAL(12,2) NOT NULL,
  price_per_sqm DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('available', 'reserved', 'sold')) DEFAULT 'available',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Unit additional costs table
CREATE TABLE unit_additional_costs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price DECIMAL(12,2) NOT NULL
);

-- Price history table
CREATE TABLE price_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  change_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  snapshot JSONB NOT NULL
);

-- Enable RLS on all tables
ALTER TABLE developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_additional_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_history ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (public read access)
CREATE POLICY "Public read access for developers" ON developers FOR SELECT USING (true);
CREATE POLICY "Public read access for projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access for units" ON units FOR SELECT USING (true);
CREATE POLICY "Public read access for unit_additional_costs" ON unit_additional_costs FOR SELECT USING (true);
CREATE POLICY "Public read access for price_history" ON price_history FOR SELECT USING (true);
```

## � Tworzenie pierwszego administratora

Po skonfigurowaniu bazy danych musisz utworzyć pierwszego użytkownika-administratora:

### Automatyczne tworzenie (zalecane)

1. **Pobierz Service Role Key** z Supabase Dashboard → Settings → API
2. **Dodaj klucz do .env.local:**
   ```bash
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
   ```
3. **Uruchom skrypt:**
   ```bash
   npm run setup:admin
   ```

Skrypt utworzy użytkownika `admin@example.com` z hasłem `admin123` i pełnymi uprawnieniami administratora.

### Szczegółowe instrukcje

Zobacz [ADMIN_SETUP.md](./ADMIN_SETUP.md) dla pełnej dokumentacji tworzenia administratora i rozwiązywania problemów.

## �📁 Struktura projektu

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout główny
│   ├── page.tsx           # Strona główna
│   ├── projekty/          # Listing projektów
│   ├── nieruchomosci/     # Szczegóły nieruchomości
│   └── admin/             # Panel administratora
├── components/            # Komponenty wielokrotnego użytku
├── lib/                   # Biblioteki i utils
│   ├── supabase.ts       # Konfiguracja Supabase
│   ├── theme.ts          # Motyw Material-UI
│   └── utils.ts          # Funkcje pomocnicze
└── types/                # Definicje typów TypeScript
```

## 🎨 Stack technologiczny

- **Frontend**: Next.js 14 + TypeScript + App Router
- **UI**: Material-UI v5 + Emotion
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Styling**: Material-UI + Tailwind CSS (utility only)
- **Deployment**: Static export ready

## 🔧 Komendy NPM

```bash
# Rozwój
npm run dev          # Uruchom serwer deweloperski

# Budowanie
npm run build        # Zbuduj aplikację
npm run export       # Eksportuj jako statyczne pliki

# Inne
npm run lint         # Sprawdź kod
npm run start        # Uruchom produkcyjną wersję
```

## 🚀 Deployment

### Hosting statyczny

1. **Zbuduj projekt**
   ```bash
   npm run build
   ```

2. **Pliki znajdują się w katalogu `out/`**
   - Przenieś zawartość na serwer

3. **Skonfiguruj CORS w Supabase**
   - Dodaj domenę w ustawieniach Authentication

## 📋 Lista zgodności prawnej

- ✅ Cena za m² powierzchni użytkowej nieruchomości
- ✅ Cena całkowita brutto nieruchomości (z VAT)
- ✅ Koszty dodatkowe (parking, piwnica, itp.)
- ✅ Dodatkowe opłaty obowiązkowe
- ✅ Historia zmian cenowych z datami
- ✅ Informacje o deweloperze
- ✅ Możliwość pobrania prospektu
- ✅ Eksport danych do dane.gov.pl

## 🆘 Wsparcie

W przypadku problemów:

1. Sprawdź [Issues na GitHub](https://github.com/BuildingDeveloper/developer-front/issues)
2. Przeczytaj dokumentację [Next.js](https://nextjs.org/docs)
3. Sprawdź dokumentację [Supabase](https://supabase.com/docs)