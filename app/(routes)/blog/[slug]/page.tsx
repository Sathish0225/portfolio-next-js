import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogDetail } from "@/components/blogs/blog-detail";
import { getAllBlogs, getBlog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogs().map((blog) => ({ slug: blog.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = getBlog((await params).slug);

  if (!blog) return {};

  return {
    title: `${blog.title} | Sathishkumar Ranganathan`,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      publishedTime: blog.date,
      images: blog.image ? [blog.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const blog = getBlog((await params).slug);

  if (!blog) notFound();

  return <BlogDetail blog={blog} />;
}
