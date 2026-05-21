import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Showcase, ShowcaseListItem } from "./type";

type ShowcaseDataFile = Showcase[];

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "showcases.json");

async function readShowcasesFile(): Promise<ShowcaseDataFile> {
  const raw = await readFile(DATA_FILE_PATH, "utf8");
  const parsed = JSON.parse(raw) as ShowcaseDataFile;
  return Array.isArray(parsed) ? parsed : [];
}

function toListItem(item: Showcase): ShowcaseListItem {
  return {
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    coverImage: item.coverImage,
    techStack: item.techStack,
  };
}

const showcaseServices = {
  async getAll(): Promise<Showcase[]> {
    return readShowcasesFile();
  },

  async getList(): Promise<ShowcaseListItem[]> {
    const data = await readShowcasesFile();
    return data.map(toListItem);
  },

  async getBySlug(slug: string): Promise<Showcase | null> {
    const data = await readShowcasesFile();
    const found = data.find((item) => item.slug === slug);
    return found ?? null;
  },
};

export default showcaseServices;
