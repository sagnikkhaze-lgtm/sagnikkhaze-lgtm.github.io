import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, ArrowRight, Github, Share2 } from "lucide-react";
import { useBlogPosts } from "@/lib/useGithub";
import { Markdown } from "@/components/Markdown";
import { Reveal, RevealWords } from "@/components/Reveal";
import { GlassCard, GlassButton, Tag, Section, Container, Glass } from "@/components/ui/glass";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { posts } = useBlogPosts();
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw new Error("Post not found");
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} — Sagnik Nag` },
      { name: "description", content: loaderData.excerpt },
      { property: "og:title", content: `${loaderData.title} — Sagnik Nag` },
      { property: "og:description", content: loaderData.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `https://sagnikkk.me/blog/${loaderData.slug}` },
      { property: "article:published_time", content: loaderData.date },
    ],
  }),
  component: BlogPostPage,
});

function BlogPostPage() {
  const post = useLoaderData<{
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    body: string;
    url: string;
  }>();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  const wordCount = post.body.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);

  return (
    <main className="min-h-screen py-16">
      <Container narrow>
        <Reveal>
          <Link to="/blog" className="btn-ghost mb-8">
            <ArrowLeft className="h-4 w-4" /> All Posts
          </Link>
        </Reveal>

        <article>
          <Reveal delay={100} className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Tag variant="outline">
                <Calendar className="h-3 w-3 mr-1" aria-hidden="true" />
                {formatDate(post.date)}
              </Tag>
              <Tag variant="outline">
                <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
                {readTime} min read
              </Tag>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              <RevealWords text={post.title} step={60} />
            </h1>
          </Reveal>

          <Reveal delay={150} className="flex flex-wrap gap-3 mb-10">
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github className="h-4 w-4" /> View on GitHub
            </a>
            <button
              type="button"
              className="btn-ghost"
              onClick={async () => {
                if (navigator.share) {
                  await navigator.share({ title: post.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                }
              }}
            >
              <Share2 className="h-4 w-4" /> Share
            </button>
          </Reveal>

          <Reveal delay={200}>
            <GlassCard className="prose prose-brand max-w-none">
              <Markdown source={post.body} />
            </GlassCard>
          </Reveal>

          {/* Footer navigation */}
          <Reveal delay={250} className="mt-16 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <Link to="/blog" className="btn-ghost flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </Link>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Written by Sagnik Nag</span>
                <a
                  href={`mailto:${site.email}?subject=Re: ${post.title}`}
                  className="text-brand hover:underline"
                >
                  Send feedback
                </a>
              </div>
            </div>
          </Reveal>
        </article>
      </Container>
    </main>
  );
}