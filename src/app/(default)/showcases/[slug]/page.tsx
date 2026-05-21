import { Metadata } from "next";
import { capitalize, extractTitleFromSlug } from "@/utils/string";
import ShowcaseDetailClient from "./_ui/ShowcaseDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const extracted = extractTitleFromSlug(slug);
  const finalTitle = capitalize(extracted || slug);

  return {
    title: `${finalTitle} | Khoa Ngo.`,
    description: `Showcase of ${finalTitle} - a project that demonstrates the capabilities of our platform and serves as an example for developers. Explore the features and functionalities of ${finalTitle} through this showcase.`,
  };
}

export default async function ShowcaseSlugPage({ params }: PageProps) {
  const { slug } = await params;
  return <ShowcaseDetailClient slug={slug} />;
}
