"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useMemo, useState, useSyncExternalStore } from "react";
import { SectionId, useSectionStore } from "@/stores/section.store";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BREAKPOINTS } from "@/constants/breakpoints";

const TABS = ["Profile", "Showcases", "Projects", "Contact"];

const subscribeMounted = () => () => {};
const getMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);
  const setActiveSection = useSectionStore((s) => s.setActiveSection);
  const activeSection = useSectionStore((s) => s.activeSection);
  const mounted = useSyncExternalStore(
    subscribeMounted,
    getMountedSnapshot,
    getServerMountedSnapshot,
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeIndex = useMemo(
    () => TABS.findIndex((t) => t.toLowerCase() === activeSection),
    [activeSection],
  );

  const isDark = resolvedTheme === "dark";

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-0 left-0 z-50 w-screen px-6 py-8 md:px-10 lg:px-14"
    >
      <div
        className={`mx-auto flex items-center ${isMobile ? "justify-end" : "justify-between"}`}
      >
        {!isMobile && (
          <Link
            href="/"
            className="left-6 text-2xl font-semibold leading-6 tracking-tight text-foreground font-roboto-slab"
          >
            Khoa <br /> Ngo.
          </Link>
        )}

        <div className="flex items-start gap-8">
          <nav className="hidden md:flex items-center gap-8 list-none">
            {TABS.map((tab, index) => (
              <li
                key={tab}
                onClick={() => {
                  setActiveSection(tab.toLowerCase() as SectionId);
                }}
                className="relative pb-2 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer "
                style={{
                  color:
                    activeIndex === index
                      ? "var(--foreground)"
                      : "var(--muted-foreground)",
                }}
              >
                {tab}
                {activeIndex === index && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-destructive"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </li>
            ))}
          </nav>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <motion.div
              initial={false}
              animate={mobileOpen ? "open" : "closed"}
              className="relative h-6 w-6 z-9999"
            >
              <motion.span
                className="absolute left-0 top-1.5 h-0.5 w-6 bg-current"
                variants={{
                  closed: { rotate: 0, y: 0, opacity: 1 },
                  open: { rotate: 45, y: 6, opacity: 1 },
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 top-3 h-0.5 w-6 bg-current"
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 },
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 top-4.5 h-0.5 w-6 bg-current"
                variants={{
                  closed: { rotate: 0, y: 0, opacity: 1 },
                  open: { rotate: -45, y: -6, opacity: 1 },
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          </button>

          {!mounted ? (
            <div className="hidden md:block h-5 w-10 animate-pulse rounded-full bg-muted" />
          ) : (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="hidden md:flex relative h-5 w-10 items-center rounded-full bg-muted px-1 transition-all duration-300"
              aria-label="Toggle theme"
            >
              <div
                className={`h-6.25 w-6.25 left-0 top-[50%] translate-y-[-50%] absolute rounded-full bg-foreground shadow-lg transition-transform duration-300 ${
                  isDark ? "translate-x-4" : "translate-x-0"
                }`}
              >
                <Sun
                  size={16}
                  className={`absolute left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] transition-all duration-300 ${
                    isDark
                      ? "opacity-0 text-muted-foreground"
                      : "opacity-100 text-accent"
                  }`}
                />
                <Moon
                  size={16}
                  className={`absolute left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] transition-all duration-300 ${
                    isDark
                      ? "opacity-100 text-primary-foreground"
                      : "opacity-0 text-muted-foreground"
                  }`}
                />
              </div>
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* close button handled by hamburger-to-x in header */}

            <div className="h-full w-full flex items-center justify-center">
              <div className="flex flex-col items-center gap-10">
                {TABS.map((tab, index) => (
                  <motion.button
                    key={tab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.05 }}
                    onClick={() => {
                      setMobileOpen(false);
                      setActiveSection(tab.toLowerCase() as SectionId);
                    }}
                    className={`text-3xl tracking-wide transition-colors ${
                      activeIndex === index
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {tab}
                  </motion.button>
                ))}

                {!mounted ? (
                  <div className="h-5 w-10 animate-pulse rounded-full bg-muted" />
                ) : (
                  <button
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    className="relative flex h-5 w-10 items-center rounded-full bg-muted px-1 transition-all duration-300"
                    aria-label="Toggle theme"
                  >
                    <div
                      className={`h-6.25 w-6.25 left-0 top-[50%] translate-y-[-50%] absolute rounded-full bg-foreground shadow-lg transition-transform duration-300 ${
                        isDark ? "translate-x-4" : "translate-x-0"
                      }`}
                    >
                      <Sun
                        size={16}
                        className={`absolute left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] transition-all duration-300 ${
                          isDark
                            ? "opacity-0 text-muted-foreground"
                            : "opacity-100 text-accent"
                        }`}
                      />
                      <Moon
                        size={16}
                        className={`absolute left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] transition-all duration-300 ${
                          isDark
                            ? "opacity-100 text-primary-foreground"
                            : "opacity-0 text-muted-foreground"
                        }`}
                      />
                    </div>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
