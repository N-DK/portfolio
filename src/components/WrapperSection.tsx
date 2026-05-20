"use client";

import { BREAKPOINTS } from "@/constants/breakpoints";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ReactNode } from "react";

type WrapperSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export default function WrapperSection({
  children,
  className,
  id,
}: WrapperSectionProps) {
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);

  return (
    <section
      id={id}
      className={`md:mt-0 lg:mt-0 xl:mt-0 ${id == "profile" ? "my-44" : "mb-44"}`}
    >
      <div
        className={`relative w-full md:w-full lg:w-[80%] xl:w-[60%] ${!isMobile && "h-screen"} flex items-center mx-auto
          px-6 py-8 md:px-10 lg:px-14
          ${className || ""}`}
      >
        {children}
      </div>
    </section>
  );
}
