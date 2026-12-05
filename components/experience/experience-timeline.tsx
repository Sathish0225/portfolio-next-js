"use client";

import { useState } from "react";

import { experiences, type Experience } from "@/data/experience";
import { SectionHeader } from "@/components/shared/section-header";
import { ExperienceCard } from "./experience-card";

type ExperienceFilter = "all" | Experience["type"];

const filters: { value: ExperienceFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "work", label: "Professional" },
  { value: "leadership", label: "Leadership" },
  { value: "education", label: "Education" },
  { value: "research", label: "Research" },
];

export function ExperienceTimeline() {
  const [activeTab, setActiveTab] = useState<ExperienceFilter>("all");

  // Only offer filters that actually have entries.
  const available = filters.filter(
    (f) => f.value === "all" || experiences.some((e) => e.type === f.value),
  );

  const filtered =
    activeTab === "all"
      ? experiences
      : experiences.filter((experience) => experience.type === activeTab);

  return (
    <section id="experience" className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-grid opacity-60" />

      <div className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
        <SectionHeader
          asPageTitle
          eyebrow="Experience"
          title={
            <>
              Professional <span className="text-gradient">journey</span>
            </>
          }
          description="10+ years across software engineering, enterprise applications, mobile platforms, cloud infrastructure and technical leadership."
        />

        {available.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {available.map((filter) => {
              const active = activeTab === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveTab(filter.value)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background/60 hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        <ol className="relative mt-12 space-y-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-border before:to-transparent md:before:left-[15px]">
          {filtered.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
