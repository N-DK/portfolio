import { use } from "react";
import { capitalize, extractTitleFromSlug } from "@/utils/string";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const finalTitle = capitalize(extractTitleFromSlug(slug));

  return {
    title: finalTitle,
    description: `Showcase of ${finalTitle} - a project that demonstrates the capabilities of our platform and serves as an example for developers. Explore the features and functionalities of ${finalTitle} through this showcase.`,
  };
}

export default function ShowcasePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  return (
    <main>
      <div>check {slug}</div>
    </main>
  );
}
