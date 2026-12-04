import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { ArrowLeft, Github, MessageSquare, Filter, X, ChevronDown } from "lucide-react";
import { useLiveRepos } from "@/lib/useGithub";
import { Markdown } from "@/components/Markdown";
import { LikeButton } from "@/components/LikeButton";
import { useEnquiry } from "@/components/EnquiryProvider";
import { Reveal } from "@/components/Reveal";
import { GlassCard, GlassButton, Tag, Section, Container, BentoGrid, BentoItem } from "@/components/ui/glass";

export const Route = createFileRoute("/projects")({
  validateSearch: (search) => ({
    filter: search.filter as string | undefined,
  }),
  head: () => ({
    meta: [
      { title: "Projects — Sagnik Nag" },
      {
        name: "description",
        content: "Full index of Sagnik Nag's public GitHub repositories with readmes, likes and enquiries.",
      },
      { property: "og:title", content: "Projects — Sagnik Nag" },
      {
        property: "og:description",
        content: "Full index of Sagnik Nag's public GitHub repositories with readmes.",
      },
    ],
  }),
  component: ProjectsPage,
});

const ALL_TAGS = ["All", "C", "Python", "HTML", "Other"] as const;
type Tag = (typeof ALL_TAGS)[number];

function ProjectsPage() {
  const { repos } = useLiveRepos();
  const search = useSearch({ strict: false });
  const [activeFilter, setActiveFilter] = useState<Tag>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const { enquireAbout } = useEnquiry();

  // Sync filter with URL
  useEffect(() => {
    if (search.filter && ALL_TAGS.includes(search.filter as Tag)) {
      setActiveFilter(search.filter as Tag);
    }
  }, [search.filter]);

  const handleFilterChange = (tag: Tag) => {
    setActiveFilter(tag);
    // Navigate with search param - handled by TanStack Router
    window.history.replaceState(null, "", tag === "All" ? "/projects" : `/projects?filter=${tag.toLowerCase()}`);
  };

  const filteredRepos = useMemo(() => {
    if (activeFilter === "All") return repos;
    return repos.filter((r) => r.language === activeFilter);
  }, [repos, activeFilter]);

  const active = filteredRepos.find((r) => r.id === activeId) ?? filteredRepos[0];

  return (
    <main className="min-h-screen py-16">
      <Container narrow>
        <Reveal>
          <Link to="/" className="btn-ghost mb-8">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-col gap-4 mb-10">
            <div>
              <p className="rule-label mb-2">Project Index</p>
              <h1 className="text-3xl md:text-4xl font-bold">
                {repos.length} repositories
                <span className="text-brand font-normal">, filtered</span>
              </h1>
            </div>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by language">
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleFilterChange(tag)}
                  className={`btn ${activeFilter === tag ? "btn-primary" : "btn-secondary"} text-xs`}
                  aria-pressed={activeFilter === tag}
                >
                  {tag === "All" ? (
                    <>
                      <Filter className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      All
                    </>
                  ) : (
                    tag
                  )}
                </button>
              ))}
              {activeFilter !== "All" && (
                <button
                  type="button"
                  onClick={() => handleFilterChange("All")}
                  className="btn-ghost text-xs"
                  aria-label="Clear filter"
                >
                  <X className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {filteredRepos.length === 0 ? (
          <Reveal className="text-center py-20">
            <p className="text-muted-foreground mb-4">No projects match "{activeFilter}"</p>
            <GlassButton variant="secondary" onClick={() => handleFilterChange("All")}>
              Show all
            </GlassButton>
          </Reveal>
        ) : (
          <>
            {/* Desktop: Bento Grid */}
            <Reveal delay={150} className="hidden lg:block">
              <BentoGrid role="list" aria-label="Projects">
                {filteredRepos.map((repo, index) => (
                  <BentoItem key={repo.id} span={2} className="relative">
                    <ProjectCard
                      repo={repo}
                      isActive={activeId === repo.id}
                      onClick={() => setActiveId(repo.id)}
                      index={index}
                    />
                  </BentoItem>
                ))}
              </BentoGrid>
            </Reveal>

            {/* Mobile: Simple List */}
            <Reveal delay={150} className="lg:hidden space-y-3">
              {filteredRepos.map((repo, index) => (
                <ProjectCardMobile
                  key={repo.id}
                  repo={repo}
                  isActive={activeId === repo.id}
                  onClick={() => setActiveId(repo.id)}
                  index={index}
                />
              ))}
            </Reveal>

            {/* Detail Panel */}
            {active && (
              <Reveal delay={200} className="mt-10 lg:mt-0 lg:col-span-2">
                <ProjectDetail
                  repo={active}
                  onClose={() => setActiveId(null)}
                  onEnquire={() => enquireAbout(active.title)}
                />
              </Reveal>
            )}
          </>
        )}
      </Container>
    </main>
  );
}

interface ProjectCardProps {
  repo: { id: string; title: string; name: string; description: string; language: string; updated: string; stars: number; url: string; readme: string };
  isActive: boolean;
  onClick: () => void;
  index: number;
}

function ProjectCard({ repo, isActive, onClick, index }: ProjectCardProps) {
  return (
    <GlassCard
      className={`h-full flex flex-col relative overflow-hidden transition-all duration-300 ${
        isActive ? "ring-2 ring-brand/50 shadow-lg" : "hover:shadow-lg hover:ring-1 ring-brand/30"
      }`}
      onClick={onClick}
      role="listitem"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      aria-selected={isActive}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <Tag>{repo.language}</Tag>
        <LikeButton itemId={`repo:${repo.id}`} />
      </div>

      <h3 className="text-xl font-bold mb-2">{repo.title}</h3>
      <p className="font-mono text-xs text-muted-foreground mb-4">{repo.name}</p>

      <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
        {repo.description}
      </p>

      <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-6 pt-4 border-t border-border/50">
        <span>{repo.updated}</span>
        <span>★ {repo.stars}</span>
      </div>

      <div className="flex gap-2 mt-auto">
        <GlassButton variant="primary" size="sm" className="flex-1" asChild>
          <Link to={`/projects/${repo.id}`}>View Details</Link>
        </GlassButton>
        <a
          href={repo.url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary size-sm flex-1"
          onClick={(e) => e.stopPropagation()}
        >
          <Github className="h-3.5 w-3.5" />
        </a>
      </div>
    </GlassCard>
  );
}

interface ProjectCardMobileProps {
  repo: { id: string; title: string; name: string; description: string; language: string; updated: string; stars: number; url: string; readme: string };
  isActive: boolean;
  onClick: () => void;
  index: number;
}

function ProjectCardMobile({ repo, isActive, onClick, index }: ProjectCardMobileProps) {
  return (
    <GlassCard
      className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 transition-all duration-300 ${
        isActive ? "ring-2 ring-brand/50" : "hover:ring-1 ring-brand/30"
      }`}
      onClick={onClick}
      role="listitem"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      aria-selected={isActive}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 flex-1">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Tag>{repo.language}</Tag>
            <LikeButton itemId={`repo:${repo.id}`} />
          </div>
          <h3 className="font-bold">{repo.title}</h3>
          <p className="font-mono text-xs text-muted-foreground">{repo.name}</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span>{repo.updated}</span>
          <span>★ {repo.stars}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed sm:max-w-xs hidden sm:block">
        {repo.description}
      </p>
      <div className="flex gap-2 mt-2 sm:mt-0">
        <GlassButton variant="primary" size="sm" asChild>
          <Link to={`/projects/${repo.id}`}>Details</Link>
        </GlassButton>
        <a
          href={repo.url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary size-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <Github className="h-3.5 w-3.5" />
        </a>
      </div>
    </GlassCard>
  );
}

interface ProjectDetailProps {
  repo: { id: string; title: string; name: string; description: string; language: string; updated: string; stars: number; url: string; readme: string };
  onClose: () => void;
  onEnquire: () => void;
}

function ProjectDetail({ repo, onClose, onEnquire }: ProjectDetailProps) {
  return (
    <GlassCard className="h-full flex flex-col">
      <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-border pb-4 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Tag>{repo.language}</Tag>
            <LikeButton itemId={`repo:${repo.id}`} />
          </div>
          <h2 className="text-xl font-bold truncate">{repo.title}</h2>
          <p className="font-mono text-xs text-muted-foreground">{repo.name}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <GlassButton variant="secondary" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </GlassButton>
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary size-sm"
          >
            <Github className="h-3.5 w-3.5" /> Repo
          </a>
          <GlassButton variant="primary" size="sm" onClick={onEnquire}>
            <MessageSquare className="h-3.5 w-3.5" /> Enquire
          </GlassButton>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Markdown source={repo.readme} />
      </div>
    </GlassCard>
  );
}