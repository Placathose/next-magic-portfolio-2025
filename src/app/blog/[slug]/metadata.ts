import { Metadata } from "next";
import { getBlogPosts } from "@/data/blog";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;

    if (!slug || slug.length === 0) {
      return {
        title: "Blog Not Found",
        description: "The requested blog post could not be found.",
      };
    }

    const posts = await getBlogPosts();
    const post = posts.find(p => p.slug === slug);

    if (!post) {
      return {
        title: "Blog Not Found",
        description: "The requested blog post could not be found.",
      };
    }

    const ogUrl = `${siteConfig.url}/blog/${slug}`;
    const ogImage = `${ogUrl}/opengraph-image`;

    return {
      title: post.metadata.title,
      description: post.metadata.summary,
      keywords: [
        post.metadata.title,
        "Blog",
        "Article",
        "Web Development",
        "Programming",
        "Technology",
        "Software Engineering",
      ],
      authors: [
        {
          name: "Bruce Wyatt",
          url: siteConfig.url,
        },
      ],
      creator: "Bruce Wyatt",
      publisher: "Bruce Wyatt",
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      openGraph: {
        title: post.metadata.title,
        description: post.metadata.summary,
        type: "article",
        url: ogUrl,
        publishedTime: post.metadata.publishedAt,
        authors: ["Bruce Wyatt"],
        siteName: siteConfig.name,
      },
      twitter: {
        card: "summary_large_image",
        title: post.metadata.title,
        description: post.metadata.summary,
        images: [ogImage],
        creator: "@Onscroll_",
        site: "@Onscroll_",
      },
      alternates: {
        canonical: ogUrl,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Blog Not Found",
      description: "The requested blog post could not be found.",
    };
  }
} 