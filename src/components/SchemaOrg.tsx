import { siteConfig } from "@/site-config";

export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": siteConfig.siteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
    logo: `${siteConfig.siteUrl}/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: "SA",
      streetAddress: siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "24.5247",
      longitude: "39.5692",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
    ],
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.twitter,
      siteConfig.social.youtube,
    ].filter((u) => !u.endsWith("/")),
    priceRange: "$$",
    servesCuisine: undefined,
    hasMap: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.whatsapp,
      contactType: "customer service",
      availableLanguage: "Arabic",
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: "24.5247",
        longitude: "39.5692",
      },
      geoRadius: "50000",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
