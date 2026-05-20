"use client";

import Image from "next/image";
import Link from "next/link";
import ShowcaseNav from "@/components/ShowcaseNav";
import { useShowcasePager } from "@/queries/showcase.query";

export default function ShowcaseDetailClient({ slug }: { slug: string }) {
  const { showcase, prev, next } = useShowcasePager(slug);

  if (!showcase) return null;

  return (
    <main>
      <div className="mx-auto w-full max-w-230 px-5 pt-10 pb-20">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-semibold leading-6 tracking-tight text-foreground font-roboto-slab"
          >
            Khoa <br /> Ngo.
          </Link>
          <ShowcaseNav
            href="/#showcases"
            label="Back"
            direction="left"
            variant="back"
          />
        </header>

        <article className="mt-10">
          <h1 className="text-foreground font-bold text-[2rem] leading-[1.1]">
            {showcase.title}
          </h1>

          {(showcase.intro?.length ? showcase.intro : [showcase.summary]).map(
            (p) => (
              <p
                key={p}
                className="mt-6 text-muted-foreground font-light leading-[1.8]"
              >
                {p}
              </p>
            ),
          )}

          {showcase.quote && (
            <blockquote className="mt-8 border-l-4 border-border pl-5">
              <p className="text-foreground/90 italic leading-[1.8]">
                {showcase.quote.text}
              </p>
              <p className="mt-3 text-muted-foreground">
                — {showcase.quote.author}
              </p>
            </blockquote>
          )}

          <div className="mt-10 flex flex-wrap gap-10">
            {!!showcase.techStack?.length && (
              <div>
                <div className="text-light font-semibold">TechStack</div>
                <div className="mt-3 flex flex-col gap-2 text-muted-foreground font-light">
                  {showcase.techStack.map((t) => (
                    <div key={t}>{t}</div>
                  ))}
                </div>
              </div>
            )}

            {showcase.links?.repo && (
              <div>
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
              </div>
            )}

            {showcase.links?.demo && (
              <div>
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
              </div>
            )}
          </div>

          <div className="mt-12 relative w-full aspect-video rounded-md overflow-hidden bg-shade">
            <Image
              src={showcase.coverImage}
              alt={showcase.title}
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {showcase.sections?.map((section) => (
            <section key={section.title} className="mt-16">
              <h2 className="text-foreground font-bold text-[1.51572rem] leading-[1.1]">
                {section.title}
              </h2>

              {section.paragraphs.map((p) => (
                <p
                  key={p}
                  className="mt-6 text-muted-foreground font-light leading-[1.8]"
                >
                  {p}
                </p>
              ))}

              {!!section.images?.length && (
                <div
                  className={`mt-10 grid gap-4 ${
                    section.images.length > 1
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {section.images.map((src) => (
                    <div
                      key={src}
                      className="relative w-full aspect-video rounded-md overflow-hidden bg-shade"
                    >
                      <Image
                        src={src}
                        alt={showcase.title}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          <hr className="mt-16 border-border" />

          <nav className="mt-10 flex items-start justify-between">
            <div>
              {prev?.slug && prev?.title && (
                <ShowcaseNav
                  href={`/showcases/${prev.slug}`}
                  label="Previous"
                  title={prev.title}
                  direction="left"
                  variant="pager"
                />
              )}
            </div>
            <div>
              {next?.slug && next?.title && (
                <ShowcaseNav
                  href={`/showcases/${next.slug}`}
                  label="Next"
                  title={next.title}
                  direction="right"
                  variant="pager"
                />
              )}
            </div>
          </nav>
        </article>
      </div>
    </main>
  );
}
