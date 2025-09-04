export type AuthorKey = "bruce";

export interface Author {
  name: string;
  avatar: string;
  bio: string;
  twitter?: string;
  github?: string;
  linkedin?: string;
}

export const authors: Record<AuthorKey, Author> = {
  bruce: {
    name: "Bruce Wyatt",
    avatar: "/gitpp.png",
    bio: "Software engineer and freelance Shopify Developer. I love experimenting with code. Learning to build AI agents is my current quest.",
    twitter: "@Onscroll_",
    github: "Placathose",
    linkedin: "bruce-ww",
  },
};

export function getAuthor(key: AuthorKey): Author {
  return authors[key];
}

export function isValidAuthor(key: string): key is AuthorKey {
  return key in authors;
}
