"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const MAX_FEATURED = 5;

// Bento placement for up to five tiles: one hero tile, then a mix of sizes.
const layout = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
];

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, MAX_FEATURED);

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Selected work
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Systems running in the real world
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Enterprise platforms for security, access control, enforcement
              and workforce operations — plus the AI tools I&apos;m building
              into them.
            </p>
          </div>

          <Button asChild variant="outline" className="group w-fit rounded-full">
            <Link href="/projects">
              All projects
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 md:grid-cols-3">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={cn(layout[index], "min-h-[340px] md:min-h-[260px]")}
            >
              <ProjectTile project={project} large={index === 0} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectTile({ project, large }: { project: Project; large: boolean }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="bento group relative flex h-full flex-col overflow-hidden transition-colors hover:border-primary/40"
    >
      {project.image ? (
        <div className="absolute inset-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={large ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/10" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-transparent to-brand-2/20" />
      )}

      <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 p-2 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </div>

      <div
        className={cn(
          "relative mt-auto p-5 sm:p-6",
          project.image ? "text-white" : "text-foreground",
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium backdrop-blur",
            project.image
              ? "border border-white/20 bg-white/10"
              : "border bg-background/60",
          )}
        >
          {project.category}
        </span>

        <h3 className={cn("mt-3 font-bold", large ? "text-2xl sm:text-3xl" : "text-xl")}>
          {project.title}
        </h3>

        <p
          className={cn(
            "mt-2 text-sm leading-6",
            large ? "line-clamp-3 max-w-xl" : "line-clamp-2",
            project.image ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, large ? 5 : 3).map((technology) => (
            <span
              key={technology}
              className={cn(
                "rounded-md px-2 py-0.5 text-xs",
                project.image ? "bg-white/10 text-white/85" : "bg-muted text-muted-foreground",
              )}
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
