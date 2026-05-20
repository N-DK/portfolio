"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Direction = "left" | "right";

type ShowcaseNavProps = {
  href: string;
  label: string;
  title?: string;
  direction?: Direction;
  variant?: "back" | "nav" | "pager";
};

export default function ShowcaseNav({
  href,
  label,
  title,
  direction = "left",
  variant = "nav",
}: ShowcaseNavProps) {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link
          href={href}
          className={
            variant === "back"
              ? "inline-flex items-center gap-2 text-muted-foreground hover:text-light transition-colors"
              : variant === "pager"
                ? "block"
                : "inline-flex items-center gap-2 text-repo hover:underline"
          }
        >
          {variant === "pager" ? (
            <div className={direction === "right" ? "text-right" : "text-left"}>
              <div className="text-muted-foreground text-sm">{label}</div>
              <div className="mt-2 inline-flex items-center gap-3 text-foreground font-semibold">
                {direction === "left" && <Icon size={20} />}
                <span>{title || ""}</span>
                {direction === "right" && <Icon size={20} />}
              </div>
            </div>
          ) : (
            <>
              {direction === "left" && <Icon size={16} />}
              <span>{label}</span>
              {direction === "right" && <Icon size={16} />}
            </>
          )}
        </Link>
      </motion.div>
    </motion.div>
  );
}
