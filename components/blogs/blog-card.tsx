"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Blog } from "@/data/blogs";

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  const date = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="bento group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
      {blog.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b bg-muted">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={blog.featured}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <time dateTime={blog.date}>{date}</time>
          <span aria-hidden="true">·</span>
          <span>{blog.readTime}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug">
          <Link
            href={`/blog/${blog.id}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {blog.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {blog.excerpt}
        </p>

        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {blog.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary">
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
