"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BlogCard } from "@/components/blogs/blog-card";
import { Button } from "@/components/ui/button";
import { Blog } from "@/data/blogs";

export function LatestPosts({ blogs }: { blogs: Blog[] }) {
  if (blogs.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Writing
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Notes from the <span className="text-gradient">workbench</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Guides and lessons from building, deploying and running real
              systems.
            </p>
          </div>

          <Button asChild variant="outline" className="group w-fit rounded-full">
            <Link href="/blog">
              All articles
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <BlogCard blog={blog} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
