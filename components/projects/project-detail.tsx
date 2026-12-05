import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers3,
} from "lucide-react";

import type { Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { MarkdownContent } from "@/components/shared/markdown-content";

function formatDate(dateString?: string) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700";

export function ProjectDetail({ project }: { project: Project }) {
  const date = formatDate(project.date);

  return (
    <article className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-grid opacity-60" />

      <div className="container mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        {/* Header */}
        <header className={`mt-8 max-w-4xl ${enter}`}>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium uppercase tracking-[0.18em] text-primary">
            {project.category}
            {date && (
              <span className="flex items-center gap-1.5 normal-case tracking-normal text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {date}
              </span>
            )}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
            {project.description}
          </p>

          {(project.github || project.liveUrl) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button asChild className="rounded-full">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1 h-4 w-4" />
                    Live project
                  </a>
                </Button>
              )}
              {project.github && (
                <Button asChild variant="outline" className="rounded-full">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-1 h-4 w-4" />
                    Source code
                  </a>
                </Button>
              )}
            </div>
          )}
        </header>

        {/* Cover */}
        <div
          style={{ animationDelay: "100ms" }}
          className={`bento relative mt-10 overflow-hidden ${
            project.image ? "aspect-[16/8]" : "h-40 md:h-56"
          } ${enter}`}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand/25 via-transparent to-brand-2/20">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
              <p className="relative px-6 text-center font-display text-3xl font-bold tracking-tight text-gradient sm:text-5xl">
                {project.title.split(" — ")[0]}
              </p>
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Main column */}
          <div className="min-w-0 lg:col-span-8">
            <section>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
                Overview
              </p>
              <p className="mt-3 text-lg leading-8 text-foreground/90">
                {project.longDescription || project.description}
              </p>
            </section>

            {project.achievements.length > 0 && (
              <section className="bento mt-10 p-6 md:p-8">
                <h2 className="text-xl font-bold">Highlights</h2>
                <ul className="mt-5 space-y-3.5">
                  {project.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span className="leading-7 text-muted-foreground">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.content && (
              <section className="mt-6">
                <MarkdownContent content={project.content} title={project.title} />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="bento p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  <Layers3 className="h-4 w-4 text-primary" />
                  Tech stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border bg-background/60 px-3 py-1 text-xs font-medium"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bento relative overflow-hidden p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
                <p className="font-display text-lg font-bold">
                  Need something similar?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  I build systems like this end to end — let&apos;s talk.
                </p>
                <Button asChild size="sm" className="mt-4 rounded-full">
                  <Link href="/contact">
                    Get in touch <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
