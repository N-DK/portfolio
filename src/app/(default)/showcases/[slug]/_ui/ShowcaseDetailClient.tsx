"use client";

import Image from "next/image";
import Link from "next/link";
import ShowcaseNav from "@/components/ShowcaseNav";
import type { Showcase, ShowcaseListItem } from "@/services";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay },
  }),
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const mediaReveal: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function ShowcaseDetailClient({
  showcase,
  prev,
  next,
}: {
  showcase: Showcase;
  prev: ShowcaseListItem | null;
  next: ShowcaseListItem | null;
}) {
  return (
    <main>
      <div className="mx-auto w-full max-w-230 px-5 pt-10 pb-20">
        {/* Header */}
        <motion.header
          className="flex items-center justify-between"
          initial="hidden"
          animate="show"
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <Link
              href="/"
              className="text-2xl font-semibold leading-6 tracking-tight text-foreground font-roboto-slab"
            >
              Khoa <br /> Ngo.
            </Link>
          </motion.div>

          <motion.div variants={staggerItem}>
            <ShowcaseNav
              href="/#showcases"
              label="Back"
              direction="left"
              variant="back"
            />
          </motion.div>
        </motion.header>

        <article className="mt-10">
          {/* Title */}
          <motion.h1
            className="text-foreground font-bold text-[2rem] leading-[1.1] mb-[1.666rem]"
            initial="hidden"
            animate="show"
            custom={0.05}
            variants={fadeUp}
          >
            {showcase.title}
          </motion.h1>

          {/* Intro paragraphs */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            {(showcase.intro?.length ? showcase.intro : [showcase.summary]).map(
              (p) => (
                <motion.p
                  key={p}
                  variants={staggerItem}
                  className="text-muted-foreground font-light leading-[1.8]"
                >
                  {p}
                </motion.p>
              ),
            )}
          </motion.div>

          {/* Quote */}
          {showcase.quote && (
            <motion.blockquote
              className="mt-8 border-l-4 border-border pl-5"
              initial="hidden"
              animate="show"
              custom={0.2}
              variants={fadeUp}
            >
              <p className="text-foreground/90 italic leading-[1.8]">
                {showcase.quote.text}
              </p>
              <p className="mt-3 text-muted-foreground">
                — {showcase.quote.author}
              </p>
            </motion.blockquote>
          )}

          {/* Meta: TechStack + Links */}
          <motion.div
            className="mt-10 grid grid-cols-3 gap-10"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            {!!showcase.techStack?.length && (
              <motion.div variants={staggerItem}>
                <div className="text-light font-semibold">TechStack</div>
                <div className="mt-3 flex flex-col gap-2 text-muted-foreground font-light">
                  {showcase.techStack.map((t) => (
                    <div key={t}>{t}</div>
                  ))}
                </div>
              </motion.div>
            )}

            {showcase.links?.repo && (
              <motion.div variants={staggerItem}>
                <div className="text-light font-semibold">Github</div>
                <div className="mt-3">
                  <Link
                    className="text-primary hover:underline"
                    href={showcase.links.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repository
                  </Link>
                </div>
              </motion.div>
            )}

            {showcase.links?.demo && (
              <motion.div variants={staggerItem}>
                <div className="text-light font-semibold">Demo</div>
                <div className="mt-3">
                  <Link
                    className="text-primary hover:underline"
                    href={showcase.links.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View site
                  </Link>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Cover image — scale up từ nhỏ hơn */}
          <motion.div
            className="mt-12 relative w-full aspect-video rounded-md overflow-hidden bg-shade"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.15,
            }}
          >
            <Image
              src={showcase.coverImage}
              alt={showcase.title}
              fill
              sizes="(min-width: 920px) 920px, 100vw"
              className="object-cover object-center"
              priority
            />
          </motion.div>

          {/* Sections — dùng whileInView để trigger khi scroll đến */}
          {showcase.sections?.map((section, index) => {
            const sectionImages = section.images ?? [];
            const hasImages = sectionImages.length > 0;
            const isReversed = hasImages && index % 2 === 1;
            const copyPosition = hasImages
              ? isReversed
                ? "lg:col-start-3"
                : "lg:col-start-2"
              : "lg:col-start-2 lg:col-span-2";
            const mediaPosition = isReversed
              ? "lg:col-start-2 lg:row-start-1"
              : "lg:col-start-3 lg:row-start-1";

            return (
              <motion.section
                key={section.title}
                className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-[5.5rem_minmax(0,1fr)_minmax(18rem,0.95fr)] lg:gap-x-12"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={staggerContainer}
              >
                <motion.div
                  variants={staggerItem}
                  className="hidden pt-12 text-xs font-light tracking-wide text-muted-foreground lg:flex lg:items-center lg:gap-3"
                >
                  <span className="h-px w-8 bg-border" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  className={`${copyPosition} max-w-[31rem] ${!hasImages ? "lg:max-w-[48rem]" : ""}`}
                >
                  <motion.h2
                    variants={staggerItem}
                    className="text-foreground font-bold text-[1.51572rem] leading-[1.1] mb-[1.666rem]"
                  >
                    {section.title}
                  </motion.h2>

                  <div className="space-y-6">
                    {section.paragraphs.map((p) => (
                      <motion.p
                        key={p}
                        variants={staggerItem}
                        className="text-muted-foreground font-light leading-[1.8]"
                      >
                        {p}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>

                {hasImages && (
                  <motion.div
                    className={`${mediaPosition} grid gap-4 lg:pt-13`}
                    variants={staggerContainer}
                  >
                    {sectionImages.map((src, imageIndex) => (
                      <motion.div
                        key={src}
                        variants={mediaReveal}
                        className={`relative w-full overflow-hidden rounded-md bg-shade ${
                          sectionImages.length > 1
                            ? imageIndex === 0
                              ? "aspect-video"
                              : "aspect-[16/10]"
                            : "aspect-video"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`${showcase.title} - ${section.title}`}
                          fill
                          sizes="(min-width: 1024px) 360px, 100vw"
                          className="object-cover object-center"
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.section>
            );
          })}

          {/* Divider */}
          <motion.hr
            className="mt-16 border-border"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          />

          {/* Pager nav */}
          <motion.nav
            className="mt-10 flex items-start justify-between"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem}>
              {prev?.slug && prev?.title && (
                <ShowcaseNav
                  href={`/showcases/${prev.slug}`}
                  label="Previous"
                  title={prev.title}
                  direction="left"
                  variant="pager"
                />
              )}
            </motion.div>
            <motion.div variants={staggerItem}>
              {next?.slug && next?.title && (
                <ShowcaseNav
                  href={`/showcases/${next.slug}`}
                  label="Next"
                  title={next.title}
                  direction="right"
                  variant="pager"
                />
              )}
            </motion.div>
          </motion.nav>
        </article>
      </div>
    </main>
  );
}
