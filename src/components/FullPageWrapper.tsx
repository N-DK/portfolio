"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue } from "framer-motion";
import { SectionId, useSectionStore } from "@/stores/section.store";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BREAKPOINTS } from "@/constants/breakpoints";
import Link from "next/link";

const SECTIONS = ["profile", "showcases", "projects", "contact"];

// Easing tùy chỉnh — cảm giác "settle" tự nhiên hơn smooth
const SNAP_EASE = [0.32, 0.72, 0, 1] as const; // cubic-bezier
const SNAP_DURATION = 0.75; // giây

export default function FullPageWrapper({
  children,
}: {
  children: React.ReactNode[];
}) {
  const activeSection = useSectionStore((s) => s.activeSection);
  const setActiveSection = useSectionStore((s) => s.setActiveSection);
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isSnapping = useRef(false);
  const currentIndex = useRef(0);
  const hasHydrated = useRef(false);
  // motionValue để track scroll position
  const scrollY = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scrollToSection = (index: number) => {
      const target = sectionRefs.current[index];
      if (!target || isSnapping.current) return;

      isSnapping.current = true;
      currentIndex.current = index;

      const targetY = index * window.innerHeight;
      const currentY = scrollY.get();

      animate(currentY, targetY, {
        duration: SNAP_DURATION,
        ease: SNAP_EASE,
        onUpdate: (latest) => {
          scrollY.set(latest);
          container.scrollTop = latest;
        },
        onComplete: () => {
          isSnapping.current = false;
        },
      });
    };

    const handleWheel = (e: WheelEvent) => {
      if (isMobile) return;
      e.preventDefault();
      if (isSnapping.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = Math.min(
        Math.max(currentIndex.current + direction, 0),
        SECTIONS.length - 1,
      );

      if (nextIndex !== currentIndex.current) {
        setActiveSection(SECTIONS[nextIndex] as SectionId);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (isSnapping.current) return;
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < 50) return;

      const direction = delta > 0 ? 1 : -1;
      const nextIndex = Math.min(
        Math.max(currentIndex.current + direction, 0),
        SECTIONS.length - 1,
      );
      if (nextIndex !== currentIndex.current) {
        setActiveSection(SECTIONS[nextIndex] as SectionId);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isMobile) return;
      if (isSnapping.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        const next = Math.min(currentIndex.current + 1, SECTIONS.length - 1);
        setActiveSection(SECTIONS[next] as SectionId);
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const next = Math.max(currentIndex.current - 1, 0);
        setActiveSection(SECTIONS[next] as SectionId);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [scrollY, setActiveSection, isMobile]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const index = SECTIONS.indexOf(activeSection);
    if (index === -1) return;

    if (!hasHydrated.current) {
      hasHydrated.current = true;
      container.scrollTop = index * window.innerHeight;
      scrollY.set(index * window.innerHeight);
      currentIndex.current = index;
      return;
    }

    if (index === currentIndex.current) return;
    isSnapping.current = true;
    currentIndex.current = index;

    const targetY = index * window.innerHeight;
    const currentY = scrollY.get();
    animate(currentY, targetY, {
      duration: SNAP_DURATION,
      ease: SNAP_EASE,
      onUpdate: (latest) => {
        scrollY.set(latest);
        container.scrollTop = latest;
      },
      onComplete: () => {
        isSnapping.current = false;
      },
    });
  }, [activeSection, scrollY]);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-scroll overscroll-none"
    >
      {isMobile && (
        <div className="px-6  py-8 flex relative w-screen items-center">
          <Link
            href="/"
            className=" absolute h-6 left-6 text-2xl font-semibold leading-6 tracking-tight text-foreground font-roboto-slab"
          >
            Khoa <br /> Ngo.
          </Link>
        </div>
      )}
      {(children as React.ReactNode[]).map((child, i) => (
        <div
          key={i}
          ref={(el) => {
            sectionRefs.current[i] = el;
          }}
          className={`${isMobile ? "" : "h-screen w-full"}`}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
