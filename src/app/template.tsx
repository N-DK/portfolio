"use client";

import { useMotion } from "@/hooks/useMotion";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { pageTransitionVariants } = useMotion();

  return (
    <AnimatePresence mode="wait">
      <LazyMotion features={domAnimation}>
        <m.div
          key={pathname}
          variants={pageTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ ease: "easeInOut", duration: 0.5 }}
        >
          {children}
        </m.div>
      </LazyMotion>
    </AnimatePresence>
  );
}
