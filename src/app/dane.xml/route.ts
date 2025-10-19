
import { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const INVESTMENT_NAME = 'Słoneczne Siedlisko';

function esc(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Number of days to include in XML history
const DAYS_HISTORY = 30;


export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const origin = `${url.protocol}//${url.host}`;

  let company: any = null;
  try {
    const { data } = await supabase.from('company_info').select('*').single();
    company = data;
  } catch (_) {}

  const companyName = company?.name || 'Deweloper';
  const companyId: string = (company?.id as string) || '00000000-0000-0000-0000-000000000000';
  const companyWebsite = company?.website_url || origin;

  const today = new Date();
  const yyyy = today.getFullYear();

  const datasetExtIdent = (companyId || '00000000-0000-0000-0000-000000000000').slice(0, 36);
  const datasetTitlePl = `Ceny ofertowe mieszkań dewelopera ${companyName} w ${yyyy} r.`;
  const datasetTitleEn = `Offer prices of apartments of developer ${companyName} in ${yyyy}.`;
  const datasetDescPl = `Zbiór danych zawiera informacje o cenach ofertowych mieszkań dewelopera ${companyName} udostępniane zgodnie z art. 19b. ust. 1 Ustawy z dnia 20 maja 2021 r. o ochronie praw nabywcy lokalu mieszkalnego lub domu jednorodzinnego oraz Deweloperskim Funduszu Gwarancyjnym (Dz. U. z 2024 r. poz. 695).`;
  const datasetDescEn = `The dataset contains information on offer prices of apartments of the developer ${companyName} made available in accordance with art. 19b. ust. 1 of the Act of May 20, 2021 on the protection of the rights of the purchaser of a residential unit or a single-family house and the Developer Guarantee Fund (Dz. U. 2024, item 695).`;

  // Generate resources for last N days
  let resourcesXml = '';
  for (let i = 0; i < DAYS_HISTORY; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const dateCompact = `${yyyy}${mm}${dd}`;
    const resourceExtIdent = ((companyId || '').replace(/-/g, '') + dateCompact).slice(0, 36) || `${dateCompact}`.padEnd(36, '0');
    const csvUrl = `${origin}/exports/ceny-ofertowe.csv?date=${dateStr}`;
    resourcesXml += `      <resource status="published">\n` +
      `        <extIdent>${esc(resourceExtIdent)}</extIdent>\n` +
      `        <url>${esc(csvUrl)}</url>\n` +
      `        <title>\n` +
      `          <polish>${esc(`Ceny ofertowe mieszkań dewelopera ${companyName} ${dateStr}`)}</polish>\n` +
      `          <english>${esc(`Offer prices for developer's apartments ${companyName} ${dateStr}`)}</english>\n` +
      `        </title>\n` +
      `        <description>\n` +
      `          <polish>${esc(`Dane dotyczące cen ofertowych mieszkań dewelopera ${companyName} udostępnione ${dateStr} zgodnie z art. 19b. ust. 1 Ustawy z dnia 20 maja 2021 r. o ochronie praw nabywcy lokalu mieszkalnego lub domu jednorodzinnego oraz Deweloperskim Funduszu Gwarancyjnym (Dz. U. z 2024 r. poz. 695).`)}</polish>\n` +
      `          <english>${esc(`Data on offer prices of apartments of the developer ${companyName} made available ${dateStr} in accordance with the law.`)}</english>\n` +
      `        </description>\n` +
      `        <availability>remote</availability>\n` +
      `        <dataDate>${dateStr}</dataDate>\n` +
      `        <specialSigns>\n` +
      `          <specialSign>X</specialSign>\n` +
      `        </specialSigns>\n` +
      `        <hasDynamicData>false</hasDynamicData>\n` +
      `        <hasHighValueData>true</hasHighValueData>\n` +
      `        <hasHighValueDataFromEuropeanCommissionList>false</hasHighValueDataFromEuropeanCommissionList>\n` +
      `        <hasResearchData>false</hasResearchData>\n` +
      `        <containsProtectedData>false</containsProtectedData>\n` +
      `      </resource>\n`;
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<ns2:datasets xmlns:ns2="urn:otwarte-dane:harvester:1.13" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n` +
    `  <dataset status="published">\n` +
    `    <extIdent>${esc(datasetExtIdent)}</extIdent>\n` +
    `    <title>\n` +
    `      <polish>${esc(datasetTitlePl)}</polish>\n` +
    `      <english>${esc(datasetTitleEn)}</english>\n` +
    `    </title>\n` +
    `    <description>\n` +
    `      <polish>${esc(datasetDescPl)}</polish>\n` +
    `      <english>${esc(datasetDescEn)}</english>\n` +
    `    </description>\n` +
    `    <updateFrequency>daily</updateFrequency>\n` +
    `    <hasDynamicData>false</hasDynamicData>\n` +
    `    <hasHighValueData>true</hasHighValueData>\n` +
    `    <hasHighValueDataFromEuropeanCommissionList>false</hasHighValueDataFromEuropeanCommissionList>\n` +
    `    <hasResearchData>false</hasResearchData>\n` +
    `    <categories>\n` +
    `      <category>ECON</category>\n` +
    `    </categories>\n` +
    `    <resources>\n` +
    resourcesXml +
    `    </resources>\n` +
    `    <tags>\n` +
    `      <tag lang="pl">Deweloper</tag>\n` +
    `    </tags>\n` +
    `  </dataset>\n` +
    `</ns2:datasets>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=UTF-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
