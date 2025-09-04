"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ReadMoreSectionProps {
  currentSlug: string[];
  currentTags?: string[];
  relatedPosts?: Array<{
    slug: string;
    title: string;
    description?: string;
    tags?: string[];
  }>;
}

export function ReadMoreSection({ 
  currentSlug, 
  currentTags, 
  relatedPosts = [] 
}: ReadMoreSectionProps) {
  if (relatedPosts.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Read more</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="h-full hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                {post.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.description}
                  </p>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {post.tags?.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
