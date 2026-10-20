import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { getAllProjects, withoutContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects | Sathishkumar Ranganathan",
  description:
    "Enterprise, web, mobile, and AI projects designed and built by Sathishkumar Ranganathan.",
};

export default function ProjectsPage() {
  return <ProjectsExplorer projects={withoutContent(getAllProjects())} />;
}
