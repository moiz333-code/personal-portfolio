import { siteMetadata } from "app/data/siteMetadata";

const base = siteMetadata.siteUrl;
export const personId = `${base}/#person`;

/** Every value here must also be visible on the site. */
export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: "M Moiz Hassan",
  alternateName: ["Muhammad Moiz Hassan", "Moiz Hassan", "mmoizhassan"],
  url: base,
  image: `${base}/images/profile.webp`,
  jobTitle: "Co-Founder & COO",
  worksFor: { "@type": "Organization", name: "Xaibridge", url: "https://xaibridge.com" },
  homeLocation: { "@type": "Place", name: "Lahore, Pakistan" },
  email: siteMetadata.email,
  sameAs: [
    siteMetadata.linkedin,
    siteMetadata.x,
    siteMetadata.github,
    siteMetadata.instagram,
    siteMetadata.facebook,
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${base}/#website`,
  url: base,
  name: "M Moiz Hassan",
  alternateName: ["mmoizhassan", "Moiz Hassan"],
  publisher: { "@id": personId },
};

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
