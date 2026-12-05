import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

import type { Blog } from "@/data/blogs";
import { MarkdownContent } from "@/components/shared/markdown-content";
import { ShareButton } from "@/components/blogs/share-button";

function formatDate(dateString?: string) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700";

export function BlogDetail({ blog }: { blog: Blog }) {
  const date = formatDate(blog.date);

  return (
    <article className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-grid opacity-60" />

      <div className="container mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-16">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All posts
          </Link>
          <ShareButton title={blog.title} text={blog.excerpt} />
        </div>

        <header className={`mt-10 ${enter}`}>
          {blog.tags && blog.tags.length > 0 && (
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              {blog.tags.join(" · ")}
            </p>
          )}
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {blog.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {blog.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              Sathishkumar Ranganathan
            </span>
            {date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {date}
              </span>
            )}
            {blog.readTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {blog.readTime}
              </span>
            )}
          </div>
        </header>

        {blog.image && (
          <div
            style={{ animationDelay: "100ms" }}
            className={`bento relative mt-10 aspect-video overflow-hidden ${enter}`}
          >
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-10 border-t pt-4">
          <MarkdownContent content={blog.content} title={blog.title} />
        </div>

        <footer className="bento relative mt-14 overflow-hidden p-6 md:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">
                Enjoyed this article?
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Share it with someone who might find it useful.
              </p>
            </div>
            <ShareButton
              title={blog.title}
              text={blog.excerpt}
              label="Share article"
              variant="default"
            />
          </div>
        </footer>
      </div>
    </article>
  );
}
