import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type ProjectImage = { src: string; alt: string; caption?: string; width: number; height: number };

export type ProjectFigure = {
  title: string;
  scope: string;
  max: number;
  rows: { label: string; value: number; display: string }[];
};

export type Project = {
  slug: string;
  title: string;
  github: string;
  tool: string;
  category: string;
  summary: string;
  order: number;
  featured?: boolean;
  summaryNote?: string;
  problem?: string;
  questions?: string[];
  skills?: string[];
  metrics?: [string, string][];
  dataset?: string;
  validation?: string;
  methodology?: string;
  dashboard?: string;
  dashboardImage?: ProjectImage;
  visualization?: string;
  coverImage?: ProjectImage;
  gallery?: ProjectImage[];
  insights?: string[];
  recommendations?: string[];
  limitations?: string;
  source?: string;
  contribution?: string;
  figure?: ProjectFigure;
  resources?: { label: string; href: string }[];
};

const directory = join(process.cwd(), "content", "project-data");
const slugs = new Set<string>();

export const projects: Project[] = readdirSync(directory)
  .filter((file) => file.endsWith(".json"))
  .map((file) => {
    const project = JSON.parse(readFileSync(join(directory, file), "utf8")) as Project;
    const required = [project.title, project.category, project.tool, project.summary];
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) ||
      file !== `${project.slug}.json` ||
      slugs.has(project.slug) ||
      !Number.isFinite(project.order) ||
      !required.every((value) => typeof value === "string" && value.trim()) ||
      !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(project.github)
    ) {
      throw new Error(`Invalid project record: ${file}. See ADDING_PROJECTS.md.`);
    }
    slugs.add(project.slug);
    return project;
  })
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
