"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";

import { BlogCard } from "@/components/blogs/blog-card";
import { Blog } from "@/data/blogs";

export function BlogList({ blogs }: { blogs: Blog[] }) {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-grid opacity-60" />
      <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <SectionHeader
          asPageTitle
          eyebrow="Blog"
          title={
            <>
              Notes from <span className="text-gradient">the work</span>
            </>
          }
          description="Thoughts on technology, development practices and lessons learned building software."
        />

        {/* Blog Grid */}
        {blogs.length > 0 ? (
          <div
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            role="list"
          >
            {blogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                role="listitem"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-12 flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-6 text-center"
          >
            <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
              <BookOpen className="h-6 w-6" />
            </div>

            <h2 className="text-lg font-semibold">No articles available</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              There are no articles published yet. Check back soon for new
              technical articles and development insights.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
