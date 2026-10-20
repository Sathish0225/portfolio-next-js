// Server-only loaders for Markdown content in /content.
// Add a new blog post or project by dropping a .md file into
// content/blogs or content/projects — no code changes needed.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import type { Blog } from "@/data/blogs";
import type { Project } from "@/data/projects";

const CONTENT_DIR = path.join(process.cwd(), "content");

type Frontmatter = Record<string, unknown>;

function readCollection(folder: string) {
  const dir = path.join(CONTENT_DIR, folder);

  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);

      return {
        id: file.replace(/\.md$/, ""),
        data: normalize(data),
        content: content.trim(),
      };
    });
}

// YAML parses unquoted dates (2026-10-20) as Date objects; keep them as strings.
function normalize(data: Frontmatter): Frontmatter {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value instanceof Date ? value.toISOString().slice(0, 10) : value,
    ]),
  );
}

// Lower `order` first, then newest date first.
function byOrderThenDate(
  a: { order?: number; date: string },
  b: { order?: number; date: string },
) {
  const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.order ?? Number.MAX_SAFE_INTEGER;

  if (orderA !== orderB) return orderA - orderB;

  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

function estimateReadTime(content: string) {
  const words = content.split(/\s+/).filter(Boolean).length;

  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function getAllBlogs(): Blog[] {
  return readCollection("blogs")
    .map(({ id, data, content }) => ({
      id,
      title: String(data.title ?? id),
      excerpt: String(data.excerpt ?? ""),
      content,
      date: String(data.date ?? ""),
      readTime: String(data.readTime ?? estimateReadTime(content)),
      tags: (data.tags as string[] | undefined) ?? [],
      image: data.image as string | undefined,
      published: data.published !== false,
      featured: data.featured === true,
      order: data.order as number | undefined,
    }))
    .filter((blog) => blog.published)
    .sort(byOrderThenDate);
}

export function getBlog(slug: string): Blog | undefined {
  return getAllBlogs().find((blog) => blog.id === slug);
}

export function getAllProjects(): Project[] {
  return readCollection("projects")
    .map(({ id, data, content }) => ({
      id,
      category: (data.category ?? "Web") as Project["category"],
      title: String(data.title ?? id),
      description: String(data.description ?? ""),
      longDescription: data.longDescription as string | undefined,
      technologies: (data.technologies as string[] | undefined) ?? [],
      achievements: (data.achievements as string[] | undefined) ?? [],
      content,
      image: String(data.image ?? ""),
      date: String(data.date ?? ""),
      github: data.github as string | undefined,
      liveUrl: data.liveUrl as string | undefined,
      featured: data.featured === true,
      published: data.published !== false,
      order: data.order as number | undefined,
    }))
    .filter((project) => project.published)
    .sort(byOrderThenDate);
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.id === slug);
}

// List pages don't render the body, so keep it out of the client payload.
export function withoutContent<T extends { content: string }>(items: T[]): T[] {
  return items.map((item) => ({ ...item, content: "" }));
}
