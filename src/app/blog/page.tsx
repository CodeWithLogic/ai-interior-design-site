import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Container from "@/components/shared/Container";
import PageIntro from "@/components/shared/PageIntro";
import { BLOG_POSTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Interior Design Journal",
  description:
    "SEO-focused interior design articles on luxury interiors, AI style quizzes, and premium home planning.",
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default function BlogPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Journal"
        title="Interior design notes for premium homes."
        description="Guides, local design insight, and AI-assisted planning ideas for homeowners preparing a refined interior project."
      />
      <section className="bg-background pb-20 sm:pb-24 lg:pb-28">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="overflow-hidden border border-luxury-muted bg-white shadow-[0_22px_70px_rgba(17,17,17,0.06)]"
              >
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-luxury-gold">
                      <span>{post.category}</span>
                      <time dateTime={post.publishedAt}>
                        {formatDate(post.publishedAt)}
                      </time>
                    </div>
                    <h2 className="mt-4 font-heading text-3xl font-medium leading-tight">
                      {post.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-foreground/64">
                      {post.excerpt}
                    </p>
                    <p className="mt-5 text-sm font-medium text-foreground">
                      {post.readTime}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
