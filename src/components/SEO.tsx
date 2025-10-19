import Head from 'next/head';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object[];
}

const defaultProps = {
  title: 'BUD Haus - Energooszczędne Domy Siedlisko | Łódź, Zgierz',
  description: 'Kameralne osiedle 6 energooszczędnych domów w Siedlisku przy ul. Akacjowej. Fotowoltaika, pompa ciepła, klimatyzacja. 15 min do Łodzi, 5 min do Zgierza.',
  keywords: 'domy energooszczędne, Siedlisko, Łódź, Zgierz, fotowoltaika, pompa ciepła, klimatyzacja, BUD Haus, domy jednorodzinne, osiedle, ul. Akacjowa, deweloper, domy na sprzedaż',
  image: 'https://budhaus.pl/og-image.jpg',
  url: 'https://budhaus.pl',
  type: 'website',
};

export default function SEO({
  title = defaultProps.title,
  description = defaultProps.description,
  keywords = defaultProps.keywords,
  image = defaultProps.image,
  url = defaultProps.url,
  type = defaultProps.type,
  structuredData = [],
}: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="language" content="pl" />
      <meta name="geo.region" content="PL-LD" />
      <meta name="geo.placename" content="Siedlisko, Łódź" />
      <meta name="geo.position" content="51.890692;19.478374" />
      <meta name="ICBM" content="51.890692, 19.478374" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="BUD Haus" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content="pl_PL" />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO meta tags */}
      <meta name="author" content="BUD HAUS sp. z o.o." />
      <meta name="copyright" content="BUD HAUS sp. z o.o." />
      <meta name="distribution" content="global" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Contact and Business Info */}
      <meta name="contact" content="kontakt@budhaus.pl" />
      <meta name="reply-to" content="kontakt@budhaus.pl" />
      <meta name="owner" content="BUD HAUS sp. z o.o." />
      
      {/* Structured Data */}
      {structuredData.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data),
          }}
        />
      ))}
      
      {/* Performance hints */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://www.google.com" />
      <link rel="dns-prefetch" href="https://maps.googleapis.com" />
      
      {/* Favicon and icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Viewport and mobile optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="format-detection" content="telephone=yes" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="BUD Haus" />
    </Head>
  );
}
