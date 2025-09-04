import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Author } from "@/lib/authors";
import { ExternalLink, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

interface AuthorCardProps {
  author: Author;
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <CardTitle className="text-base">{author.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{author.bio}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {author.twitter && (
            <Link href={`https://twitter.com/${author.twitter.replace("@", "")}`} target="_blank">
              <Badge variant="outline" className="gap-1">
                <Twitter className="h-3 w-3" />
                Twitter
              </Badge>
            </Link>
          )}
          {author.github && (
            <Link href={`https://github.com/${author.github}`} target="_blank">
              <Badge variant="outline" className="gap-1">
                <Github className="h-3 w-3" />
                GitHub
              </Badge>
            </Link>
          )}
          {author.linkedin && (
            <Link href={`https://linkedin.com/in/${author.linkedin}`} target="_blank">
              <Badge variant="outline" className="gap-1">
                <Linkedin className="h-3 w-3" />
                LinkedIn
              </Badge>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
