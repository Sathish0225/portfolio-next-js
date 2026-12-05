import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Render as the page's main heading (h1) with a larger size. */
  asPageTitle?: boolean;
  className?: string;
}

/**
 * Left-aligned eyebrow + heading + description, shared by every page so
 * sections read the same way across the site.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  asPageTitle = false,
  className,
}: SectionHeaderProps) {
  const Heading = asPageTitle ? "h1" : "h2";

  return (
    <div
      className={cn(
        "max-w-2xl animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700",
        className,
      )}
    >
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "mt-2 font-bold tracking-tight",
          asPageTitle
            ? "text-4xl sm:text-5xl md:text-6xl"
            : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-3 text-muted-foreground",
            asPageTitle && "mt-5 text-base leading-7 md:text-lg",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
