import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  absoluteUrl,
  createBreadcrumbJsonLd,
  createShowcaseJsonLd,
  getShowcaseDescription,
  getShowcaseTitle,
  jsonLdScriptContent,
  siteName,
} from "@/lib/seo";
import {
  showcaseServices,
  type Showcase,
  type ShowcaseListItem,
} from "@/services";
import ShowcaseDetailClient from "./_ui/ShowcaseDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function toShowcaseListItem(showcase: Showcase): ShowcaseListItem {
  return {
    slug: showcase.slug,
    title: showcase.title,
    summary: showcase.summary,
    coverImage: showcase.coverImage,
    techStack: showcase.techStack,
  };
}

async function getShowcasePageData(slug: string) {
  const showcases = await showcaseServices.getAll();
  const index = showcases.findIndex((item) => item.slug === slug);
  const showcase = index >= 0 ? showcases[index] : null;

  return {
    showcase,
    prev: index > 0 ? toShowcaseListItem(showcases[index - 1]) : null,
    next:
      index >= 0 && index < showcases.length - 1
        ? toShowcaseListItem(showcases[index + 1])
        : null,
  };
}

export async function generateStaticParams() {
  const showcases = await showcaseServices.getAll();
  return showcases.map((showcase) => ({ slug: showcase.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { showcase } = await getShowcasePageData(slug);

  if (!showcase) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = getShowcaseTitle(showcase);
  const description = getShowcaseDescription(showcase);
  const pathname = `/showcases/${showcase.slug}`;

  return {
    title: `${title} | ${siteName}`,
    description,
    keywords: [
      showcase.title,
      ...showcase.techStack,
      "project case study",
      "portfolio project",
    ],
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      type: "article",
      url: pathname,
      siteName,
      title,
      description,
      images: [
        {
          url: showcase.coverImage,
          alt: `${showcase.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(showcase.coverImage)],
    },
  };
}

export default async function ShowcaseSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const { showcase, prev, next } = await getShowcasePageData(slug);

  if (!showcase) {
    notFound();
  }

  const showcaseJsonLd = [
    createBreadcrumbJsonLd([
      { name: "Home", item: absoluteUrl("/") },
      { name: showcase.title, item: absoluteUrl(`/showcases/${showcase.slug}`) },
    ]),
    createShowcaseJsonLd(showcase),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScriptContent(showcaseJsonLd),
        }}
      />
      <ShowcaseDetailClient showcase={showcase} prev={prev} next={next} />
    </>
  );
}
