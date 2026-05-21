"use client";

import Link from "next/link";
import { FaCodeBranch, FaLaptopCode, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import languageColors from "@/constants/languageColors";
import type { GitHubLanguages } from "@/services";

type ProjectItemProps = {
  title: string;
  des: string;
  languages: GitHubLanguages;
  star: number;
  fork: number;
  index?: number;
};

export default function ProjectItem({
  title,
  des,
  languages,
  star,
  fork,
  index = 0,
}: ProjectItemProps) {
  const langEntries = Object.entries(languages).filter(
    ([, bytes]) => bytes > 0,
  );
  const totalBytes = langEntries.reduce((total, [, bytes]) => total + bytes, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.97, transition: { duration: 0.1 } }}
      className="border rounded-lg border-solid border-repo-border p-4 cursor-pointer"
    >
      <div className="flex items-center gap-1">
        <FaLaptopCode />
        <Link
          className="font-medium text-[.9rem] leading-normal text-repo hover:underline underline-offset-2 transition-all duration-300 ease-in-out"
          href={`https://github.com/N-DK/${title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {title}
        </Link>
      </div>

      <p className="mt-2.5 text-[.8rem] leading-normal font-light text-light">
        {des}
      </p>

      {/* Language bar — chỉ render khi có data */}
      {langEntries.length > 0 && (
        <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full gap-0.5">
          {langEntries.map(([lang, bytes]) => {
            const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
            return (
              <div
                key={lang}
                title={`${lang}: ${pct.toFixed(1)}%`}
                className="h-full transition-all duration-300"
                style={{
                  width: `${pct}%`,
                  backgroundColor: languageColors[lang] ?? "#6b7280",
                }}
              />
            );
          })}
        </div>
      )}

      {/* Language legend + stats */}
      <div className="flex items-center justify-between mt-3">
        {/* Legend: mỗi ngôn ngữ 1 dot + tên + % */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {langEntries.map(([lang, bytes]) => {
            const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
            return (
              <div
                key={lang}
                className="flex items-center gap-1 text-[.7rem] text-light"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: languageColors[lang] ?? "#6b7280" }}
                />
                <span>{lang}</span>
                <span className="text-muted-foreground">{pct.toFixed(1)}%</span>
              </div>
            );
          })}
        </div>

        {/* Star + Fork */}
        <div className="flex items-center gap-3 text-[.7rem] text-light shrink-0">
          <span className="flex items-center gap-1">
            <FaStar />
            {star}
          </span>
          <span className="flex items-center gap-1">
            <FaCodeBranch />
            {fork}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
