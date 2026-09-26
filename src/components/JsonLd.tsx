import { owner } from "@/data/owner";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://riuma.studio/#person",
        name: owner.name,
        jobTitle: owner.role,
        worksFor: {
          "@type": "Organization",
          name: owner.brand,
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: owner.education.institution,
        },
        description: owner.bioShort,
        url: "https://riuma.studio",
        sameAs: [
          owner.socials.github,
          owner.socials.behance,
          owner.socials.dribbble,
          owner.socials.linkedin,
          owner.socials.instagram,
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://riuma.studio/#organization",
        name: owner.brand,
        alternateName: owner.subBrand,
        url: "https://riuma.studio",
        founder: {
          "@id": "https://riuma.studio/#person",
        },
        description: owner.heroHeadline,
      },
      {
        "@type": "WebSite",
        "@id": "https://riuma.studio/#website",
        url: "https://riuma.studio",
        name: "RIUMA STD",
        publisher: {
          "@id": "https://riuma.studio/#organization",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
