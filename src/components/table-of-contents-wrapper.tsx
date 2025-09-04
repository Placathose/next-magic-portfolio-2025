"use client";

import { useEffect, useState } from "react";
import { TableOfContents } from "@/components/table-of-contents";
import { MobileTableOfContents } from "@/components/mobile-toc";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsWrapperProps {
  htmlContent: string;
}

export function TableOfContentsWrapper({ htmlContent }: TableOfContentsWrapperProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    const extractHeadings = () => {
      // Find all heading elements in the actual rendered content
      const headingElements = document.querySelectorAll('.prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6');
      const extractedHeadings: Heading[] = [];
      
      headingElements.forEach((element) => {
        const tagName = element.tagName.toLowerCase();
        const level = parseInt(tagName.charAt(1));
        const text = element.textContent?.trim() || '';
        
        // Generate an ID if none exists
        let id = element.id;
        if (!id) {
          id = text.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
          element.id = id;
        }
        
        extractedHeadings.push({ id, text, level });
      });
      
      setHeadings(extractedHeadings);
    };

    // Wait for the content to be rendered and then extract headings
    const timer = setTimeout(extractHeadings, 100);
    return () => clearTimeout(timer);
  }, [htmlContent]);

  return (
    <>
      <div className="hidden lg:block">
        <TableOfContents headings={headings} />
      </div>
      <MobileTableOfContents headings={headings} />
    </>
  );
}
