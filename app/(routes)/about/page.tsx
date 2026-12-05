import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Lightbulb,
  LockKeyhole,
  MapPin,
  MessageSquare,
  Smartphone,
  Users,
} from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { education } from "@/data/education";

export const metadata = {
  title: "About | Sathishkumar Ranganathan",
  description:
    "Full-stack software developer in Singapore with 10+ years in IT, building web, mobile and AI-powered systems.",
};

const stats = [
  { value: "10+", label: "Years in IT" },
  { value: "5+", label: "Years full-stack" },
  { value: "30+", label: "Projects shipped" },
  { value: "AI", label: "Current focus" },
];

const engineeringAreas = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Production web applications, REST APIs, backend services and modern frontends.",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile",
    description:
      "Cross-platform apps with Flutter and React Native alongside React and Next.js web apps.",
  },
  {
    icon: Cloud,
    title: "Cloud & Deployment",
    description:
      "AWS, Docker and CI/CD pipelines, with monitoring and performance tuning in production.",
  },
  {
    icon: Database,
    title: "Data & Backend Systems",
    description:
      "Relational and NoSQL data models, query optimisation and maintainable backend architecture.",
  },
  {
    icon: LockKeyhole,
    title: "Security & Access Control",
    description:
      "Authentication, RBAC, API security and secure development practices.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Applications",
    description:
      "LLM applications, RAG, embeddings and AI APIs woven into real product workflows.",
  },
];

const principles = [
  {
    icon: Layers3,
    title: "Build for maintainability",
    description:
      "Clear architecture, separation of concerns and code that stays easy to change as systems grow.",
  },
  {
    icon: Lightbulb,
    title: "Solve the real problem",
    description:
      "Understand the business need first, then choose the simplest reliable solution that delivers value.",
  },
  {
    icon: Users,
    title: "Collaborate & communicate",
    description:
      "Clear communication, knowledge sharing and close work with engineering and business teams.",
  },
  {
    icon: MessageSquare,
    title: "Keep learning",
    description:
      "Continuously exploring new technology — right now, applying AI to practical engineering problems.",
  },
];

const aiFocus = [
  "Generative AI",
  "LLM Applications",
  "RAG",
  "Embeddings",
  "AI APIs",
  "Agents & Workflows",
];

function delay(ms: number) {
  return { animationDelay: `${ms}ms` };
}

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700";

export default function AboutPage() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-grid opacity-60" />

      {/* Intro */}
      <section className="container mx-auto max-w-6xl px-4 pb-12 pt-12 md:px-6 md:pt-20">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={`bento p-6 md:p-10 lg:col-span-8 ${enter}`}>
            <SectionHeader
              asPageTitle
              eyebrow="About me"
              title={
                <>
                  Building software that{" "}
                  <span className="text-gradient">solves real problems</span>
                </>
              }
              description={
                <>
                  I&apos;m Sathishkumar Ranganathan, a full-stack software
                  developer with 10+ years across software development, IT
                  infrastructure, web, mobile and cloud systems.
                </>
              }
            />
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Most of my work is production systems for security, facilities
              and operations teams — built with Laravel, React, Next.js,
              Flutter, Node.js and AWS. Today I&apos;m extending that into
              AI-powered applications: LLMs, RAG, embeddings and intelligent
              workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="rounded-full">
                <Link href="/projects">
                  See my work <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>

          <div
            style={delay(80)}
            className={`bento group relative min-h-[320px] overflow-hidden lg:col-span-4 ${enter}`}
          >
            <Image
              src="/images/profile.png"
              alt="Sathishkumar Ranganathan"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-display text-lg font-bold">
                Full-Stack Developer
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75">
                <MapPin className="h-3.5 w-3.5" />
                Singapore
              </p>
            </div>
          </div>

          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={delay(160 + i * 60)}
              className={`bento p-5 lg:col-span-3 ${enter}`}
            >
              <p className="font-display text-3xl font-bold text-gradient">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What I build */}
      <section className="container mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <SectionHeader
          eyebrow="Engineering profile"
          title={
            <>
              What I <span className="text-gradient">build</span>
            </>
          }
          description="The full lifecycle — architecture, implementation, deployment and continuous improvement."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="bento group p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Focus + education */}
      <section className="container mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="bento relative overflow-hidden p-6 md:p-8 lg:col-span-3">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Current focus
            </p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              Expanding into <span className="text-gradient">AI engineering</span>
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Building practical depth in generative AI and putting it to work
              in real products — from AI video pipelines to assistants inside
              enterprise systems.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {aiFocus.map((item) => (
                <span
                  key={item}
                  className="rounded-full border bg-background/60 px-3 py-1 text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bento p-6 md:p-8 lg:col-span-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Education
            </p>
            {education.map((edu) => (
              <div key={edu.id} className="mt-2">
                <h3 className="text-xl font-bold">{edu.degree}</h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {edu.startDate} – {edu.endDate} · {edu.location}
                </p>
                {edu.gpa && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    CGPA {edu.gpa}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="container mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <SectionHeader
          eyebrow="Principles"
          title={
            <>
              How I <span className="text-gradient">work</span>
            </>
          }
          description="The habits that guide how I approach engineering and problem solving."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {principles.map((principle, i) => {
            const Icon = principle.icon;
            return (
              <div key={principle.title} className="bento flex gap-5 p-6">
                <span className="font-display text-3xl font-bold text-primary/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold">{principle.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
