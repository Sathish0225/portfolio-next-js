import type { ReactNode } from "react";
import Image from "next/image";

/**
 * Small, dependency-free Markdown renderer for the content in /content.
 * Supports headings, paragraphs, bold/italic/code/links, bullet and numbered
 * lists, blockquotes, fenced code, tables, image rows and horizontal rules.
 */

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text: string) {
  return (
    escapeHtml(text)
      .replace(
        /`([^`]+)`/g,
        '<code class="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">$1</code>',
      )
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, url: string) => {
        const external = /^https?:/.test(url);
        return `<a href="${url}"${
          external ? ' target="_blank" rel="noopener noreferrer"' : ""
        } class="font-medium text-primary underline-offset-4 hover:underline">${label}</a>`;
      })
  );
}

const Html = ({ as: Tag = "span", html, className }: {
  as?: "span" | "p" | "li" | "th" | "td";
  html: string;
  className?: string;
}) => <Tag className={className} dangerouslySetInnerHTML={{ __html: inline(html) }} />;

const splitRow = (row: string) =>
  row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

const isTableSeparator = (row: string) => /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(row.trim());

const headingClass: Record<number, string> = {
  2: "mt-12 text-2xl md:text-3xl",
  3: "mt-8 text-xl md:text-2xl",
  4: "mt-6 text-lg",
  5: "mt-6 text-base",
  6: "mt-6 text-base",
};

interface MarkdownContentProps {
  content: string;
  /** Used as image alt text fallback. A leading "# Title" is always skipped. */
  title?: string;
}

export function MarkdownContent({ content, title }: MarkdownContentProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  const isBlockStart = (line: string) =>
    /^(#{1,6}\s|```|>|[-*]\s|\d+\.\s|!\[|\|)/.test(line) || /^(-{3,}|\*{3,})$/.test(line);

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(line)) {
      blocks.push(<hr key={key++} className="my-10 border-border" />);
      i++;
      continue;
    }

    // Headings
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      i++;
      if (level === 1 && blocks.length === 0) {
        // A leading "# Title" repeats the title already shown in the page header.
        continue;
      }
      const Tag = `h${Math.max(2, level)}` as "h2" | "h3" | "h4" | "h5" | "h6";
      blocks.push(
        <Tag
          key={key++}
          className={`scroll-mt-28 font-bold tracking-tight ${headingClass[Math.max(2, level)]}`}
          dangerouslySetInnerHTML={{ __html: inline(text) }}
        />,
      );
      continue;
    }

    // Fenced code
    if (line.startsWith("```")) {
      const language = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <div key={key++} className="bento my-6 overflow-hidden">
          {language && (
            <div className="border-b px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {language}
            </div>
          )}
          <pre className="overflow-x-auto p-5 font-mono text-sm leading-6">
            <code>{code.join("\n")}</code>
          </pre>
        </div>,
      );
      continue;
    }

    // Images (one or more on a line)
    if (line.startsWith("![")) {
      const images = [...line.matchAll(/!\[(.*?)\]\((.*?)\)/g)];
      const cols =
        images.length === 1
          ? "grid-cols-1"
          : images.length === 2
            ? "sm:grid-cols-2"
            : "sm:grid-cols-2 lg:grid-cols-3";
      blocks.push(
        <div key={key++} className={`my-8 grid gap-4 ${cols}`}>
          {images.map(([, alt, src], n) => (
            <figure key={n} className="bento overflow-hidden">
              <Image
                src={src}
                alt={alt || title || ""}
                width={1600}
                height={1000}
                sizes={images.length === 1 ? "(max-width: 896px) 100vw, 896px" : "(max-width: 640px) 100vw, 50vw"}
                className="h-auto w-full"
              />
              {alt && (
                <figcaption className="border-t px-4 py-2.5 text-center text-xs text-muted-foreground">
                  {alt}
                </figcaption>
              )}
            </figure>
          ))}
        </div>,
      );
      i++;
      continue;
    }

    // Tables
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        if (!isTableSeparator(lines[i])) rows.push(splitRow(lines[i]));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={key++} className="bento my-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {head.map((cell, n) => (
                  <Html key={n} as="th" html={cell} className="px-4 py-3 text-left font-semibold" />
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className="border-b transition-colors last:border-0 hover:bg-muted/30">
                  {row.map((cell, n) => (
                    <Html key={n} as="td" html={cell} className="px-4 py-3 align-top text-muted-foreground" />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Blockquote
    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote key={key++} className="my-6 rounded-r-xl border-l-4 border-primary bg-primary/5 px-5 py-4 italic text-muted-foreground">
          <Html html={quote.join(" ")} />
        </blockquote>,
      );
      continue;
    }

    // Lists
    const ordered = /^\d+\.\s/.test(line);
    if (ordered || /^[-*]\s/.test(line)) {
      const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(pattern, ""));
        i++;
      }
      const ListTag = ordered ? "ol" : "ul";
      blocks.push(
        <ListTag
          key={key++}
          className={`my-5 space-y-2.5 pl-6 text-muted-foreground marker:text-primary ${
            ordered ? "list-decimal marker:font-semibold" : "list-disc"
          }`}
        >
          {items.map((item, n) => (
            <Html key={n} as="li" html={item} className="pl-1 leading-7" />
          ))}
        </ListTag>,
      );
      continue;
    }

    // Paragraph: join consecutive plain lines
    const paragraph: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i].trim())) {
      paragraph.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <Html key={key++} as="p" html={paragraph.join(" ")} className="my-5 leading-8 text-muted-foreground" />,
    );
  }

  return <div className="text-base md:text-[1.05rem]">{blocks}</div>;
}
