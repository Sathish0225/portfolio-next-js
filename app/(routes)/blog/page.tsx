import type { Metadata } from "next";

import { BlogList } from "@/components/blogs/blog-list";
import { getAllBlogs, withoutContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog | Sathishkumar Ranganathan",
  description:
    "Articles on software development, DevOps, and engineering practices.",
};

export default function BlogPage() {
  return <BlogList blogs={withoutContent(getAllBlogs())} />;
}
