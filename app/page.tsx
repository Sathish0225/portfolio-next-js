import { Hero } from "@/components/home/hero";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { SkillsShowcase } from "@/components/home/skills-showcase";
import { Achievements } from "@/components/home/achievements";
import { LatestPosts } from "@/components/home/latest-posts";
import { Testimonials } from "@/components/home/testimonials";
import { getAllBlogs, getAllProjects, withoutContent } from "@/lib/content";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FeaturedProjects
        projects={withoutContent(
          getAllProjects().filter((project) => project.featured),
        )}
      />
      <SkillsShowcase />
      <Achievements />
      <LatestPosts blogs={withoutContent(getAllBlogs().slice(0, 3))} />
      <Testimonials />
    </div>
  );
}
