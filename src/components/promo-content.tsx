import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

interface PromoContentProps {
  variant: "desktop" | "mobile";
}

export function PromoContent({ variant }: PromoContentProps) {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="text-base">Enjoyed this post?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Follow me on social media for more content like this.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="https://github.com/Placathose" target="_blank">
            <Button variant="outline" size="sm" className="gap-1">
              <Github className="h-3 w-3" />
              GitHub
            </Button>
          </Link>
          <Link href="https://x.com/Onscroll_" target="_blank">
            <Button variant="outline" size="sm" className="gap-1">
              <ExternalLink className="h-3 w-3" />
              Twitter
            </Button>
          </Link>
        </div>
        {variant === "desktop" && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground">
              Built with Next.js, Tailwind CSS, and Fumadocs
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
