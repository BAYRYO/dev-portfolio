"use client";

import { useEffect, useState, useMemo } from "react";
import { slugify } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  content: string;
}

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const headings = useMemo(() => {
    // Extract headings from markdown content
    const lines = content.split("\n");
    const extractedHeadings: Heading[] = [];
    let isInCodeBlock = false;

    lines.forEach((line) => {
      // Check for code blocks to ignore headings inside them
      if (line.trim().startsWith("```")) {
        isInCodeBlock = !isInCodeBlock;
        return;
      }

      if (isInCodeBlock) return;

      // Match h1, h2, h3 headings
      const match = line.match(/^(#{1,3})\s+(.+)$/);
      if (match) {
        const level = match[1].length;
        const rawText = match[2].trim();

        // Strip markdown formatting
        const text = rawText
          .replace(/\*\*(.*?)\*\*/g, "$1") // Bold
          .replace(/__(.*?)__/g, "$1") // Bold
          .replace(/\*(.*?)\*/g, "$1") // Italic
          .replace(/_(.*?)_/g, "$1") // Italic
          .replace(/`([^`]+)`/g, "$1") // Code
          .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1") // Links
          .replace(/<[^>]*>/g, ""); // HTML tags

        const id = slugify(text);
        extractedHeadings.push({ id, text, level });
      }
    });

    return extractedHeadings;
  }, [content]);

  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      headings.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="sticky top-24 hidden xl:block w-64">
      <h4 className="font-semibold mb-4 text-sm">Sur cette page</h4>
      <ul className="space-y-2 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            style={{ paddingLeft: `${(heading.level - 1) * 12}px` }}
          >
            <a
              href={`#${heading.id}`}
              className={cn(
                "block transition-colors hover:text-foreground",
                activeId === heading.id
                  ? "text-foreground font-medium"
                  : "text-muted-foreground"
              )}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(heading.id)?.scrollIntoView({
                  behavior: "smooth",
                });
                setActiveId(heading.id);
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
