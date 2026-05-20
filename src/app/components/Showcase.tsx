"use client";

import WrapperContent from "@/components/WrapperContent";
import WrapperSection from "../../components/WrapperSection";
import ShowcaseCarousel from "@/components/ShowcaseCarousel";
import { useShowcasesQuery } from "@/queries/showcase.query";

type ShowcaseApiItem = {
  slug: string;
  title: string;
  summary: string;
  coverImage: string;
  techStack: string[];
};

export default function Showcase() {
  const { data, isLoading } = useShowcasesQuery();

  const items =
    (data as ShowcaseApiItem[] | undefined)?.map((item) => {
      return {
        slug: item.slug,
        title: item.title,
        des: item.summary,
        image_url: item.coverImage,
        techStack: item.techStack,
      };
    }) ?? [];

  return (
    <WrapperSection className="lg:w-[75%] xl:w-[75%]" id="showcases">
      <WrapperContent
        title="Showcase."
        des="These are some highlight projects. Each page discusses the purpose of the project, what was learned, and how I came up with solutions."
      >
        <div className="mt-8">
          <ShowcaseCarousel items={isLoading ? [] : items} />
        </div>
      </WrapperContent>
    </WrapperSection>
  );
}
