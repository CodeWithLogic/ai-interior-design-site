import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ConsultationCta from "@/components/home/ConsultationCta";
import Container from "@/components/shared/Container";
import { BLOG_POSTS, COMPANY } from "@/lib/constants";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <article className="bg-background pb-20 pt-32 sm:pb-24 sm:pt-36 lg:pb-28">
        <Container className="max-w-5xl">
          <Link
            href="/blog"
            className="text-sm font-semibold uppercase tracking-[0.22em] text-luxury-gold transition hover:text-foreground"
          >
            Journal
          </Link>
          <h1 className="mt-5 max-w-4xl font-heading text-5xl font-medium leading-tight text-balance sm:text-6xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-foreground/56">
            <span>{post.category}</span>
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            <span>{post.readTime}</span>
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-luxury-muted">
            <Image
              src={post.image}
              alt={post.title}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          <div className="prose prose-neutral mt-10 max-w-3xl text-foreground">
            <p className="font-heading text-2xl leading-snug text-foreground">
              {post.excerpt}
            </p>
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-foreground/70">
                {paragraph}
              </p>
            ))}
            <p className="text-base leading-8 text-foreground/70">
              For a project-specific plan, {COMPANY.name} can convert your room
              photos, floor plan, and preferences into a refined design brief.
            </p>
          </div>
        </Container>
      </article>
      <ConsultationCta />
    </main>
  );
}
