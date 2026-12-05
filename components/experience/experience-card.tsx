"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";

import type { Experience } from "@/data/experience";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

const formatDate = (date?: string) => {
  if (!date) return "Present";
  const [year, month] = date.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString(
    "en-US",
    { month: "short", year: "numeric" },
  );
};

function getExperienceIcon(type: Experience["type"]) {
  switch (type) {
    case "education":
      return GraduationCap;
    case "leadership":
      return Users;
    default:
      return Briefcase;
  }
}

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const Icon = getExperienceIcon(experience.type);

  return (
    <li
      style={{ animationDelay: `${Math.min(index, 6) * 70}ms` }}
      className="relative pl-10 animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 md:pl-14"
    >
      {/* Timeline node */}
      <span
        className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border bg-background md:h-8 md:w-8 ${
          experience.isCurrent
            ? "border-primary text-primary shadow-[0_0_0_4px] shadow-primary/15"
            : "text-muted-foreground"
        }`}
      >
        <Icon className="h-3 w-3 md:h-3.5 md:w-3.5" />
      </span>

      <article className="bento group p-5 transition-colors hover:border-primary/40 md:p-7">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            {experience.companyLogo && (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border bg-background">
                <Image
                  src={experience.companyLogo}
                  alt={experience.company}
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight md:text-xl">
                {experience.title}
              </h3>
              <p className="mt-0.5 flex items-center gap-1.5 font-medium text-primary">
                {experience.company}
                {experience.companyWebsite && (
                  <a
                    href={experience.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${experience.company}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:justify-end">
            {experience.isCurrent && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                Current
              </span>
            )}
            <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
              {experience.employmentType}
            </span>
          </div>
        </header>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(experience.startDate)} —{" "}
            {experience.isCurrent ? "Present" : formatDate(experience.endDate)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {experience.location}
          </span>
        </div>

        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          {experience.description}
        </p>

        {experience.achievements?.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {experience.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-sm leading-6 text-muted-foreground">
                  {achievement}
                </span>
              </li>
            ))}
          </ul>
        )}

        {(experience.techStack?.length ?? 0) > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 border-t pt-5">
            {experience.techStack?.map((tech) => (
              <span
                key={tech}
                className="rounded-full border bg-background/60 px-3 py-1 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}
