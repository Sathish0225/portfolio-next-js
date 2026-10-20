import {
  BrainCircuit,
  Building2,
  Cloud,
  FlaskConical,
  Layers3,
  LucideIcon,
  Monitor,
  PlugZap2,
  Smartphone,
} from "lucide-react";

export type ProjectCategory =
  | "All"
  | "AI"
  | "Enterprise"
  | "Web"
  | "Mobile"
  | "Desktop"
  | "Cloud"
  | "Plugin"
  | "Practice & Experiments";

export const projectCategoryConfig: {
  value: ProjectCategory;
  label: string;
  icon: LucideIcon;
}[] = [
  {
    value: "All",
    label: "All Projects",
    icon: Layers3,
  },
  {
    value: "AI",
    label: "AI & GenAI",
    icon: BrainCircuit,
  },
  {
    value: "Enterprise",
    label: "Enterprise",
    icon: Building2,
  },
  {
    value: "Web",
    label: "Web",
    icon: Layers3,
  },
  {
    value: "Mobile",
    label: "Mobile",
    icon: Smartphone,
  },
  {
    value: "Desktop",
    label: "Desktop",
    icon: Monitor,
  },
  {
    value: "Cloud",
    label: "Cloud",
    icon: Cloud,
  },
  {
    value: "Plugin",
    label: "Plugin",
    icon: PlugZap2,
  },
  {
    value: "Practice & Experiments",
    label: "Practice & Experiments",
    icon: FlaskConical,
  },
];

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  achievements: string[];
  content: string;
  image: string;
  date: string;
  github?: string;
  liveUrl?: string;
  featured: boolean;
  published?: boolean;
  // Optional manual sort: lower numbers show first, otherwise newest date first.
  order?: number;
}

// Project entries live in content/projects/*.md and are loaded by lib/content.ts.
