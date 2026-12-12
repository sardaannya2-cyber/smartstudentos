import sharingImage from "@/assets/studentos-sharing.jpg.asset.json";

export const SITE_URL = "https://smartstudentos.lovable.app";
export const SITE_NAME = "StudentOS";
/** Google Search Console verification token (the content value of the meta tag). Leave empty to omit the tag. */
export const GOOGLE_SITE_VERIFICATION = "mCSdTnp7hkZ1U9fFQswe5M_IA89gE83gRjNdyCPzGio";
export const OG_IMAGE = `${SITE_URL}${sharingImage.url}`;

/** Full head() for a public marketing page: title, description, social cards and canonical. */
export function pageHead(path: string, title: string, description: string, jsonLd: object[] = []) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "StudentOS — Everything You Need as a Student" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function toolHead(path: string, name: string, title: string, description: string) {
  return pageHead(path, title, description, [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name,
      url: `${SITE_URL}${path}`,
      description,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any (web browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools" },
      { name, path },
    ]),
  ]);
}
