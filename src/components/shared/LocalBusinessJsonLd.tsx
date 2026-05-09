import { COMPANY } from "@/lib/constants";

export default function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: COMPANY.name,
    description: COMPANY.tagline,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Boring Road",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411048",
      addressCountry: "IN",
    },
    areaServed: COMPANY.serviceArea,
    priceRange: "₹₹₹",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
