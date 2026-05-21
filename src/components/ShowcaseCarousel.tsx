// components/ShowcaseCarousel.tsx
"use client";

import useEmblaCarousel from "embla-carousel-react";
import ShowcaseItem from "@/components/ShowcaseItem";
import { useCallback, useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BREAKPOINTS } from "@/constants/breakpoints";

type ShowcaseItemProps = {
  title: string;
  des: string;
  slug: string;
  image_url: string;
  techStack: string[];
};

export default function ShowcaseCarousel({
  items = [],
}: {
  items?: ShowcaseItemProps[];
}) {
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);
  const isLg = useMediaQuery(BREAKPOINTS.lg);

  const slidesToScroll = isLg ? 4 : isMobile ? 1 : 2;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const updateSnaps = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    };

    queueMicrotask(updateSnaps);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", updateSnaps);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", updateSnaps);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex-none w-full sm:w-1/2 lg:w-1/4 pr-6"
            >
              <ShowcaseItem {...item} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center mt-8 gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide group ${index + 1}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === selectedIndex ? "bg-foreground" : "bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
