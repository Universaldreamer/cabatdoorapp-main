/* eslint-disable react/no-unknown-property */
import Head from 'next/head';

const localBusinessSchemas = [
  {
    city: 'Patna',
    region: 'Bihar',
    latitude: '25.5941',
    longitude: '85.1376',
    url: 'https://cabatdoor.com',
  },
  {
    city: 'Lucknow',
    region: 'Uttar Pradesh',
    latitude: '26.8467',
    longitude: '80.9462',
    url: 'https://cabatdoor.com',
  },
  {
    city: 'Ranchi',
    region: 'Jharkhand',
    latitude: '23.3441',
    longitude: '85.3096',
    url: 'https://cabatdoor.com',
  },
  {
    city: 'Kolkata',
    region: 'West Bengal',
    latitude: '22.5726',
    longitude: '88.3639',
    url: 'https://cabatdoor.com',
  },
  {
    city: 'Delhi',
    region: 'Delhi',
    latitude: '28.6139',
    longitude: '77.2090',
    url: 'https://cabatdoor.com',
  },
];


const Meta = ({
  title = 'CabAtDoor - Book outstation cabs | Lowest Fare | Online Cab Booking | Taxi Service | Car Rental |Cab at door',
  description = 'Book outstation cab from all over India, one way drop taxi, local hourly car rental, airport taxi at best price. Price starts Rs. 9/Km.',
  keywords = 'outstation cabs, taxi service, cab booking, online cab booking, airport taxi, car rental',
  author = 'CabAtDoor',
  publisher = 'https://www.cabatdoor.com/',
  ogImage = 'https://www.cabatdoor.com/assets/img/logo/featured-image.jpg',
  ogUrl = 'https://cabatdoor.com',
  twitterHandle = '@cabatdoor',
}) => (
  <Head>
    <base href="https://cabatdoor.com/" />
    <meta httpEquiv="X-UA-Compatible" content="IE=edge,chrome=1" />
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="copyright" content="2024 Cab At Door" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="keywords" content={keywords} />
    <meta name="author" content={author} />
    <meta name="publisher" content={publisher} />
    <meta name="robots" content="index, follow" />

    {/* Open Graph / Facebook */}
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={ogImage} />
    <meta property="og:url" content={ogUrl} />

    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content={twitterHandle} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImage} />
    <link rel="canonical" href="https://www.cabatdoor.com" />
    {/* Favicon */}
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="shortcut icon" href="/favicon.ico" />

    {/* Preload */}
    <link
      rel="preload"
      fetchpriority="high"
      as="image"
      href="assets/img/background/main-mobile.webp"
      type="image/webp"
    />

    {/* Schema Markup */}
    {/* <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'CabAtDoor',
        url: 'https://cabatdoor.com/',
        logo: 'https://cabatdoor.com/assets/img/logo/srtours.png',
      })}
    </script> */}

    {localBusinessSchemas.map((location, index) => (
      <script key={index} type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "CabAtDoor",
          logo: 'https://cabatdoor.com/assets/img/logo/logo.jpeg',
          image: ogImage,
          "@id": `${location.url}#${location.city.toLowerCase()}`,
          url: location.url,
          telephone: "+91-7654466209",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Main Office",
            addressLocality: location.city,
            addressRegion: location.region,
            postalCode: "840001",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: location.latitude,
            longitude: location.longitude,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          ],
        })}
      </script>
    ))}

  </Head>
);

export default Meta;
