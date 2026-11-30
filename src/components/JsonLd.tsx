import { site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        email: site.email,
        telephone: site.phoneTel,
        description: site.description,
        areaServed: {
          "@type": "Country",
          name: "Maroc",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneTel,
          contactType: "customer service",
          availableLanguage: ["French", "Arabic"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: site.name,
        url: site.url,
        description: site.description,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "MA",
        serviceType: [
          "Création d’applications mobiles",
          "Développement de logiciels",
          "Accompagnement informatique",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "fr-MA",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
