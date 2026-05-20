"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { SectionId, useSectionStore } from "@/stores/section.store";

const SECTIONS = ["profile", "showcases", "projects", "contact"];

export default function PageIndicator() {
  const setActiveSection = useSectionStore((s) => s.setActiveSection);
  const activeSection = useSectionStore((s) => s.activeSection);
  const activeIndex = useMemo(
    () => SECTIONS.indexOf(activeSection),
    [activeSection],
  );

  const handleClick = (section: string) => {
    setActiveSection(section as SectionId);
  };

  return (
    <div className="flex w-8.75 h-25 fixed top-1/2 transform -translate-y-1/2 z-9999 items-start justify-center flex-col ml-6 md:ml-10 lg:ml-14">
      {SECTIONS.map((section, i) => {
        const isActive = i === activeIndex;

        return (
          <div
            key={section}
            onClick={() => handleClick(section)}
            className="relative overflow-hidden w-full h-5 flex items-center cursor-pointer rounded-full"
          >
            <motion.div
              className="h-0.5 rounded-full bg-foreground"
              initial={false}
              animate={{
                width: isActive ? "100%" : "70%",
                opacity: isActive ? 1 : 0.4,
                scaleY: isActive ? 1.5 : 1,
              }}
              transition={{
                width: { type: "spring", stiffness: 300, damping: 28 },
                opacity: { duration: 0.25 },
                scaleY: { duration: 0.2 },
              }}
              style={{ originY: "center" }}
            />
          </div>
        );
      })}
    </div>
  );
}
