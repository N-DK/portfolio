import type { Showcase } from "@/services";

export const siteName = "Khoa Ngo.";
export const ownerName = "Ngo Dang Khoa";
export const ownerEmail = "ngodangkhoawork271103@gmail.com";
export const siteDescription =
  "Portfolio of Ngo Dang Khoa, a software engineer building polished web applications with React, Next.js, TypeScript, and modern frontend tooling.";

export const socialLinks = [
  "https://github.com/N-DK",
  "https://www.linkedin.com/in/%C4%91%C4%83ng-khoa-ng%C3%B4-338237308/",
];

const fallbackSiteUrl = "https://portfolio.khoango.cloud";

function isLocalSiteUrl(siteUrl: string) {
  try {
    const { hostname } = new URL(siteUrl);
    return ["localhost", "127.0.0.1", "0.0.0.0"].includes(hostname);
  } catch {
    return false;
  }
}

export function getSiteUrl() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    fallbackSiteUrl;

  const normalizedSiteUrl = siteUrl.replace(/\/$/, "");

  if (
    process.env.NODE_ENV === "production" &&
    isLocalSiteUrl(normalizedSiteUrl)
  ) {
    return fallbackSiteUrl;
  }

  return normalizedSiteUrl;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

export function getShowcaseDescription(showcase: Showcase) {
  return showcase.description || showcase.summary;
}

export function getShowcaseTitle(showcase: Showcase) {
  const primaryTech = showcase.techStack?.[0];
  return primaryTech
    ? `${showcase.title} - ${primaryTech} Project Case Study`
    : `${showcase.title} - Project Case Study`;
}

export function jsonLdScriptContent(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function createPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: ownerName,
    alternateName: "Khoa Ngo",
    url: getSiteUrl(),
    email: `mailto:${ownerEmail}`,
    image: absoluteUrl("/ava.jpg"),
    jobTitle: "Software Engineer",
    sameAs: socialLinks,
  };
}

export function createWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: getSiteUrl(),
    description: siteDescription,
    publisher: {
      "@type": "Person",
      name: ownerName,
    },
  };
}

export function createBreadcrumbJsonLd(
  items: Array<{ name: string; item: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function createShowcaseJsonLd(showcase: Showcase) {
  const projectUrl = absoluteUrl(`/showcases/${showcase.slug}`);
  const sameAs = [showcase.links?.demo, showcase.links?.repo].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: showcase.title,
    headline: getShowcaseTitle(showcase),
    description: getShowcaseDescription(showcase),
    image: absoluteUrl(showcase.coverImage),
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    codeRepository: showcase.links?.repo,
    programmingLanguage: showcase.techStack,
    runtimePlatform: "Web",
    creator: {
      "@type": "Person",
      name: ownerName,
      url: getSiteUrl(),
    },
    sameAs,
  };
}
