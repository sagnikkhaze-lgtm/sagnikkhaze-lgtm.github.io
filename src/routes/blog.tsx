import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, FileText, ArrowRight } from "lucide-react";
import { useBlogPosts } from "@/lib/useGithub";
import { Reveal } from "@/components/Reveal";
import { GlassCard, GlassButton, Tag, Section, Container, Glass } from "@/components/ui/glass";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Sagnik Nag" },
      {
        name: "description",
        content: "Notes and write-ups by Sagnik Nag on C, Python, applied GenAI and everyday software engineering.",
      },
      { property: "og:title", content: "Blog — Sagnik Nag" },
      { property: "og:description", content: "Notes and write-ups on C, Python and applied GenAI by Sagnik Nag." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { posts, isLoading } = useBlogPosts();

  return (
    <main className="min-h-screen py-16">
      <Container narrow>
        <Reveal>
          <Link to="/" className="btn-ghost mb-8">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </Reveal>

        <Reveal delay={100} className="mb-12">
          <p className="rule-label mb-2">Writing</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Notes from the terminal
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Technical write-ups on systems programming, applied AI, and the occasional 
            "I spent 6 hours debugging this so you don't have to."
          </p>
        </Reveal>

        {isLoading ? (
          <Reveal delay={150}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <GlassCard key={i} className="h-64 animate-shimmer" />
              ))}
            </div>
          </Reveal>
        ) : posts.length === 0 ? (
          <Reveal delay={150} className="text-center py-20">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" aria-hidden="true" />
            <h2 className="text-xl font-bold mb-2">No posts yet</h2>
            <p className="text-muted-foreground">Check back soon — I'm writing.</p>
          </Reveal>
        ) : (
          <Reveal delay={150}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
              ))}
            </div>
          </Reveal>
        )}

        {/* Newsletter/CTA */}
        <Reveal delay={300} className="mt-16">
          <GlassCard className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Don't miss the next one
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Posts are rare but dense. No spam, no fluff — just technical notes 
              when I learn something worth sharing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={site.blogSource}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FileText className="h-4 w-4 mr-2" /> Browse on GitHub
              </a>
              <a
                href={`mailto:${site.email}?subject=Blog suggestion`}
                className="btn-secondary"
              >
                Suggest a topic
              </a>
            </div>
          </GlassCard>
        </Reveal>
      </Container>
    </main>
  );
}

interface BlogCardProps {
  post: { slug: string; title: string; date: string; excerpt: string; body: string; url: string };
  index: number;
}

function BlogCard({ post, index }: BlogCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  // Estimate reading time
  const wordCount = post.body.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);

  return (
    <article style={{ animationDelay: `${index * 80}ms` }}>
      <GlassCard className="h-full flex flex-col p-6 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-3">
            <Tag variant="outline">
              <Calendar className="h-3 w-3 mr-1" aria-hidden="true" />
              {formatDate(post.date)}
            </Tag>
            <Tag variant="outline">
              <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
              {readTime} min read
            </Tag>
          </div>

          <h3 className="text-xl font-bold mb-3 group-hover:text-brand transition-colors">
            {post.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
            {post.excerpt}
          </p>

          <Link
            to={`/blog/${post.slug}`}
            className="btn-ghost text-sm w-full group-hover:bg-brand/10 transition-colors"
          >
            Read more
            <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </GlassCard>
    </article>
  );
}