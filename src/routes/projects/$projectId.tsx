import { createFileRoute, Link, useParams, useLoaderData } from "@tanstack/react-router";
import { ArrowLeft, Github, MessageSquare, ExternalLink, Clock, Star, Tag as TagIcon, FileCode } from "lucide-react";
import { useLiveRepos } from "@/lib/useGithub";
import { Markdown } from "@/components/Markdown";
import { LikeButton } from "@/components/LikeButton";
import { useEnquiry } from "@/components/EnquiryProvider";
import { Reveal, RevealWords } from "@/components/Reveal";
import { GlassCard, GlassButton, Tag, Section, Container } from "@/components/ui/glass";

export const Route = createFileRoute("/projects/$projectId")({
  loader: async ({ params }) => {
    const { repos } = useLiveRepos();
    const repo = repos.find((r) => r.id === params.projectId);
    if (!repo) throw new Error("Project not found");
    return repo;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} — Sagnik Nag` },
      {
        name: "description",
        content: loaderData.description,
      },
      { property: "og:title", content: `${loaderData.title} — Sagnik Nag` },
      { property: "og:description", content: loaderData.description },
      { property: "og:url", content: `https://sagnikkk.me/projects/${loaderData.id}` },
    ],
  }),
  component: ProjectCaseStudy,
});

function ProjectCaseStudy() {
  const { projectId } = useParams({ strict: false });
  const repo = useLoaderData<{
    id: string;
    title: string;
    name: string;
    description: string;
    language: string;
    updated: string;
    stars: number;
    url: string;
    readme: string;
  }>();
  const { enquireAbout } = useEnquiry();

  if (!repo) return null;

  return (
    <main className="min-h-screen py-16">
      <Container narrow>
        <Reveal>
          <Link to="/projects" className="btn-ghost mb-8">
            <ArrowLeft className="h-4 w-4" /> All Projects
          </Link>
        </Reveal>

        <Reveal delay={100} className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Tag>{repo.language}</Tag>
            <LikeButton itemId={`repo:${repo.id}`} />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <RevealWords text={repo.title} step={60} />
          </h1>
          <p className="font-mono text-sm text-muted-foreground mb-6">{repo.name}</p>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">
            {repo.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <TagIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {repo.language}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Updated {repo.updated}
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {repo.stars} stars
            </span>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex flex-wrap gap-3 mb-12">
          <GlassButton variant="primary" size="lg" asChild>
            <a href={repo.url} target="_blank" rel="noreferrer" className="flex items-center gap-2">
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </GlassButton>
          <GlassButton variant="secondary" size="lg" onClick={() => enquireAbout(repo.title)}>
            <MessageSquare className="h-4 w-4" /> Enquire
          </GlassButton>
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost size-lg flex items-center gap-2"
            aria-label="Open in new tab"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>

        {/* README Content */}
        <Reveal delay={200}>
          <Section id="readme" narrow>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">README</h2>
              <a
                href={`${repo.url}/blob/main/README.md`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-sm"
              >
                <FileCode className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Edit on GitHub
              </a>
            </div>
            <GlassCard className="prose prose-brand max-w-none">
              <Markdown source={repo.readme} />
            </GlassCard>
          </Section>
        </Reveal>

        {/* Quick Actions */}
        <Reveal delay={250}>
          <Section narrow>
            <GlassCard className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
              <div>
                <p className="font-bold">Want to discuss this project?</p>
                <p className="text-sm text-muted-foreground">Send an enquiry and I'll get back to you.</p>
              </div>
              <GlassButton variant="primary" size="lg" onClick={() => enquireAbout(repo.title)}>
                <MessageSquare className="h-4 w-4" /> Enquire About {repo.title}
              </GlassButton>
            </GlassCard>
          </Section>
        </Reveal>
      </Container>
    </main>
  );
}