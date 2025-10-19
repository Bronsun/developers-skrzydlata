
# Developer Price Transparency App, Project Overview & Requirements

## Legal Requirements (Ustawa 2025 "Jawność Cen Deweloperów")

**Background:** A new Polish law effective 11 July 2025 mandates that real estate developers publicly disclose pricing information for all residential units or houses they offer. Non compliance can lead to heavy fines up to 10 percent of annual turnover and legal claims by buyers. The key legal obligations are:

- **Dedicated Website:** Each developer must operate their own website for each development project or investment stage where the required information is published. The website address must be included in all advertisements and sales materials.

- **Full Price Disclosure:** For every offered apartment or house, including those under reservation, the site **must display**:
  - The **price per 1 m² of usable floor area** of the unit, labeled for example "Cena za 1 m²".
  - The **total price of the property** including VAT, labeled for example "Cena całkowita brutto".
  - The **price of each ancillary space or right** associated with the unit, if not already included in the above price, for example storage rooms, basements, bike boxes, parking spots, share in private road. Each item and price must be listed separately.
  - **Any additional required payments** the buyer must make to the developer under the sale contract, other than the purchase price, for example infrastructure or utility hookup fees, road costs.
  - All the above prices must be **gross, include VAT**. Clearly indicate that prices include VAT, for example "(z VAT)".

- **Real time Updates and Price History:** If any price or fee from the above list changes, the developer **must update the website on the same day**, note the **date of the change**, **while preserving all previously posted information**. Therefore the site must maintain a **public history of price changes** for each unit:
  - Display the **initial price** at the start of sales and every subsequent change with the date of each update.
  - The **full price history must be accessible** to the public.
  - If a discrepancy arises between the website price and the price offered in the contract, the buyer can demand the most favorable price.

- **Daily Reporting to Government Portal:** Developers are also required to **report these price data daily** to the Ministry via the government open data portal dane.gov.pl. The system should facilitate daily data export or upload in the required format.

## Functional Requirements

### Public Facing Site Features (Customer View)

- **Project Listing and Details:** List all current projects. For each project display:
  - Project name and description.
  - Location of the development.
  - Developer information, company name, registered office address or main place of business, address of the sales office, contact email and phone.
  - Download link to the *część ogólna prospektu informacyjnego* (prospectus) PDF.

- **Listings of Units (Offers):** Show every residential unit that is for sale including those under reservation with:
  - Unit identifier, basic characteristics and floor area in m².
  - Price per square meter PLN/m².
  - Total price of the unit, gross.
  - Ancillary item prices, for example parking, storage, each listed separately.
  - Other mandatory fees.
  - VAT notice, prices are gross.
  - Date of last price update.

- **Historical Price Info:** Provide a view where users can see the complete price history for each unit with every change and its date.

- **Unit Availability Status:** Indicate status, available, reserved, sold. Keep sold units visible until the whole project is completed.

### Developer Admin Panel Features

- **Developer Account Management:** Multi tenant SaaS, Supabase Auth email/password. Each developer manages their own data.

- **Project CRUD:** Developers can create, read, update, archive projects. Fields: name, location, sales office address, prospectus upload, sales start date.

- **Unit CRUD:** Within a project developers can add, edit, mark reserved, mark sold. Editing prices automatically logs history, keeps previous value with timestamp. Additional costs list with free form name and price.

- **Public Data Preview:** Admin can preview public page for verification.

- **Daily Data Reporting:** Provide export in required XLSX or CSV template, optionally integrate API to dane.gov.pl with background job. Keep audit log of reports.

- **Data Security:** Supabase Row Level Security to isolate developer data.

### Database Schema Outline (PostgreSQL)

- **developers**: id, name, office_address, business_address, contact_email, contact_phone, timestamps.
- **projects**: id, developer_id, name, location, sales_office_address, prospectus_url, sales_start_date, sales_end_date, timestamps.
- **units**: id, project_id, identifier, type, floor_area, rooms, price_total, price_per_sqm, status, timestamps.
- **unit_additional_costs**: id, unit_id, name, price.
- **price_history**: id, unit_id, change_date, snapshot JSONB.

### Tech Stack

- **Front End:** React + Vite or Next.js in static export mode, Material UI v5, Polish UI text, English code.
- **Backend:** Supabase database, Auth, Storage for prospectus PDFs, Edge Functions for scheduled exports.
- **Deployment:** Produce static build, host on shared hosting, configure CORS for Supabase, optional embed script for custom domains.
- **Development:** TypeScript, modular React components, admin routes behind auth, environment variables for Supabase keys.

### Testing and Verification

Create a compliance checklist to verify:
- Price per m², total price, ancillary costs, extra fees all displayed.
- Last update date visible.
- Full price history accessible.
- Prospectus PDF downloadable.
- Daily export created and sent.

Following this specification ensures developers meet all obligations of the 2025 transparency law, build consumer trust and avoid legal penalties.
