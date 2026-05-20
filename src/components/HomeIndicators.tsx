"use client";

import NextSection from "@/components/NextSection";
import PageIndicator from "@/components/PageIndicator";
import ScrollDownIndicator from "@/components/ScrollDownIndicator";
import SocialMediaIndicator from "@/components/SocialMediaIndicator";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BREAKPOINTS } from "@/constants/breakpoints";

export default function HomeIndicators() {
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);
  if (isMobile) return null;

  return (
    <>
      <NextSection />
      <PageIndicator />
      <ScrollDownIndicator />
      <SocialMediaIndicator />
    </>
  );
}

