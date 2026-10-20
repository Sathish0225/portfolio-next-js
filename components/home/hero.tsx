"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { socialLinks } from "@/data/social";

const roles = [
  "Full-Stack Software Engineer",
  "AI Application Developer",
  "Backend & API Engineer",
  "Cloud Application Developer",
];

const technologies = [
  "Laravel",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MySQL",
  "AWS",
  "Docker",
  "Claude API",
  "RAG",
];

const stats = [
  { value: "10+", label: "Years in IT" },
  { value: "5+", label: "Years building software" },
  { value: "20+", label: "Projects shipped" },
];

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  mail: <Mail className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />,
};

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setRoleIndex((index) => (index + 1) % roles.length),
      3000,
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="container mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Intro */}
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 bento relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:col-span-8 lg:row-span-2"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to new opportunities
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
                Hi, I&apos;m Sathishkumar.
                <span className="text-gradient block pb-1">
                  I build enterprise platforms & AI-powered apps.
                </span>
              </h1>

              <div className="relative mt-5 h-7 overflow-hidden">
                <p
                  key={roles[roleIndex]}
                  className="animate-in fade-in slide-in-from-bottom-3 font-mono text-sm text-primary duration-500 sm:text-base"
                >
                  {"> "}
                  {roles[roleIndex]}
                </p>
              </div>

              <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                10+ years in IT, shipping web, mobile and cloud systems for
                security, access control and workforce operations — now
                bringing LLMs and AI copilots into real enterprise workflows.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="group rounded-full">
                <Link href="/projects">
                  View my work
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="/resume.pdf" download="Sathishkumar_Ranganathan_Resume.pdf">
                  <Download className="mr-1 h-4 w-4" />
                  Resume
                </a>
              </Button>

              <div className="flex items-center gap-1 sm:ml-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="rounded-full p-2.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {socialIcons[social.icon]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Portrait */}
          <div
            style={{ animationDelay: "80ms" }}
            className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 bento group relative min-h-[320px] overflow-hidden lg:col-span-4"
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
                Sathishkumar Ranganathan
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75">
                <MapPin className="h-3.5 w-3.5" />
                Singapore · Open to India & international
              </p>
            </div>
          </div>

          {/* Stats */}
          <div
            style={{ animationDelay: "160ms" }}
            className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 grid grid-cols-3 gap-4 lg:col-span-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bento flex flex-col justify-center p-4 text-center"
              >
                <div className="text-gradient font-display text-3xl font-bold">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-4 text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tech marquee */}
          <div
            style={{ animationDelay: "240ms" }}
            className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 bento flex flex-col justify-center gap-3 overflow-hidden py-5 lg:col-span-8"
          >
            <p className="px-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Tools I ship with
            </p>
            <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex shrink-0 animate-[marquee_30s_linear_infinite] gap-2 pr-2">
                {[...technologies, ...technologies].map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="whitespace-nowrap rounded-full border bg-background/60 px-3 py-1.5 text-sm font-medium"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Now */}
          <div
            style={{ animationDelay: "320ms" }}
            className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 bento relative overflow-hidden p-5 lg:col-span-4"
          >
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-brand-2/20 blur-2xl" />
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <BrainCircuit className="h-4 w-4 text-primary" />
              Currently
            </div>
            <p className="mt-3 text-sm leading-6">
              Building AI copilots, RAG pipelines and computer-vision analytics
              into security operations platforms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
