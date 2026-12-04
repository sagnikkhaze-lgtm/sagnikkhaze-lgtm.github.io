import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, ArrowUp, Github, Terminal, BookOpen, Zap, Code2, Brain, Calendar, BarChart2 } from "lucide-react";
import { Suspense, lazy } from "react";
import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { Reveal, RevealWords } from "@/components/Reveal";
import { repos } from "@/data/repos";
import { cPrograms } from "@/data/cPrograms";
import { ProjectsDeck } from "@/components/ProjectsDeck";
import { EnquiryForm } from "@/components/EnquiryForm";
import { BlogSection } from "@/components/BlogSection";
import { Socials } from "@/components/Socials";
import { GlassCard, Glass, Tag, Section, Container, GlassButton, BentoGrid, BentoItem } from "@/components/ui/glass";

// Lazy-loaded heavy components
const CSession = lazy(() => import("@/components/CSession").then((m) => ({ default: m.CSession })));
const GitHubHeatmap = lazy(() => import("@/components/GitHubHeatmap").then((m) => ({ default: m.GitHubHeatmap })));
const SkillRadar = lazy(() => import("@/components/SkillRadar").then((m) => ({ default: m.SkillRadar })));

function ComponentSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse ${className}`}>
      <div className="h-8 w-3/4 bg-muted rounded mb-4" />
      <div className="h-4 w-1/2 bg-muted rounded mb-2" />
      <div className="h-4 w-1/3 bg-muted rounded" />
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sagnik Nag — Software Developer Portfolio" },
      {
        name: "description",
        content: "Sagnik Nag builds in C, Python and Java. Browse the project deck, run the C fundamentals session, and send an enquiry.",
      },
      { property: "og:title", content: "Sagnik Nag — Software Developer Portfolio" },
      {
        property: "og:description",
        content: "Project deck, interactive C fundamentals session and direct enquiry line.",
      },
      { property: "og:url", content: "https://sagnikkk.me" },
      { property: "og:image", content: "https://avatars.githubusercontent.com/u/sagnikkhaze-lgtm" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      {/* About — Bento Grid */}
      <Section id="about" narrow>
        <div className="flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7" as="article">
            <p className="rule-label mb-3">01 / About</p>
            <h2 className="mb-6 text-3xl md:text-4xl">
              <RevealWords text="I write code that" delay={80} step={55} />
              <br />
              <RevealWords text="doesn't waste your time" delay={140} step={55} className="text-brand" />
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I'm Sagnik Nag, a software developer at <strong>{site.college}</strong>. 
              My work lives at the intersection of <strong>systems programming</strong> — pointers, memory, 
              file I/O in C — and <strong>applied AI</strong> — LangChain, Gradio, OpenAI APIs. 
              Every repo ships with docs, tests, and locked deps. No mystery meat.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl">
              Currently: {repos.length} public repositories, {cPrograms.length} C programs documented, 
              5 runnable in-browser. All open source. All MIT.
            </p>
          </Reveal>

          <Reveal className="md:col-span-5" delay={200} as="aside">
            <GlassCard className="h-full">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="h-5 w-5 text-brand" aria-hidden="true" />
                <p className="rule-label">Stack</p>
              </div>
              <ul className="space-y-2.5 font-mono text-sm text-muted-foreground">
                {site.tools.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand/50" aria-hidden="true" />
                    {t}
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand/50" aria-hidden="true" />
                  macOS (daily driver)
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-border">
                <p className="rule-label mb-3">Find me</p>
                <div className="space-y-2 font-mono text-sm">
                  <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-brand transition-colors">
                    <Github className="h-4 w-4" /> github.com/sagnikkhaze-lgtm
                  </a>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-brand transition-colors">
                    <Mail className="h-4 w-4" /> {site.email}
                  </a>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* GitHub Heatmap & Skill Radar */}
      <Section id="stats" narrow>
        <Reveal>
          <p className="rule-label mb-2">Stats</p>
          <h2 className="mb-8 text-3xl md:text-4xl">
            <RevealWords text="Code activity" delay={80} step={55} />
            <br />
            <RevealWords text="& skill breakdown" delay={140} step={55} className="text-brand" />
          </h2>
        </Reveal>

        <Reveal delay={150} className="grid gap-6 lg:grid-cols-2">
          <Suspense fallback={<ComponentSkeleton className="h-[300px]" />}>
            <GitHubHeatmap />
          </Suspense>
          <Suspense fallback={<ComponentSkeleton className="h-[300px]" />}>
            <SkillRadar />
          </Suspense>
        </Reveal>
      </Section>

      {/* Featured Projects — Bento Grid */}
      <Section id="projects" narrow>
        <div className="flex flex-col gap-6 mb-10">
          <Reveal>
            <p className="rule-label mb-2">02 / Projects</p>
            <h2 className="text-3xl md:text-4xl">
              <RevealWords text="Code I've shipped" delay={80} step={55} />
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <BentoGrid className="bento-grid" role="list" aria-label="Featured projects">
              {/* C Practice Fundamentals - Large card */}
              <BentoItem span={2} rowSpan={2} className="relative">
                <GlassCard className="h-full flex flex-col p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent opacity-50" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <Code2 className="h-5 w-5 text-brand" aria-hidden="true" />
                      <Tag>C</Tag>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">C Practice Fundamentals</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                      16 programs covering pointers, dynamic memory, file I/O, structs, enums, and games. 
                      Five run interactively in your browser — no setup required.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Link to="/c-fundamentals" className="btn-primary">
                        <Zap className="h-4 w-4" /> Run in Browser
                      </Link>
                      <a href="https://github.com/sagnikkhaze-lgtm/C-practice-fundamentals" target="_blank" rel="noreferrer" className="btn-secondary">
                        <Github className="h-4 w-4" /> View Source
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </BentoItem>

              {/* Featured Software Projects */}
              <BentoItem span={2} className="relative">
                <GlassCard className="h-full flex flex-col p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-50" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="h-5 w-5 text-accent" aria-hidden="true" />
                      <Tag variant="outline">Python / AI</Tag>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Featured Software Projects</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      Curated portfolio of applied GenAI tools — Tech Jargon Explainer (LangChain + Gradio + GPT-4o-mini), 
                      with more flagship projects incoming.
                    </p>
                    <a href="https://github.com/sagnikkhaze-lgtm/featured-software-projects" target="_blank" rel="noreferrer" className="btn-outline mt-auto">
                      <Github className="h-4 w-4" /> Explore
                    </a>
                  </div>
                </GlassCard>
              </BentoItem>

              {/* HTML Learning */}
              <BentoItem span={2} className="relative">
                <GlassCard className="h-full flex flex-col p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-50" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                      <Tag variant="outline">HTML / CSS</Tag>
                    </div>
                    <h3 className="text-xl font-bold mb-2">HTML Learning</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      Foundational HTML5 & CSS practice: semantic layouts, multimedia embeds, tables, 
                      and responsive basics. Clean, commented, beginner-friendly.
                    </p>
                    <a href="https://github.com/sagnikkhaze-lgtm/html-learning" target="_blank" rel="noreferrer" className="btn-outline mt-auto">
                      <Github className="h-4 w-4" /> View
                    </a>
                  </div>
                </GlassCard>
              </BentoItem>

              {/* All Projects Link Card */}
              <BentoItem span={2} className="relative">
                <GlassCard className="h-full flex items-center justify-center p-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                  <div className="relative z-10 text-center">
                    <Github className="h-10 w-10 mx-auto mb-4 text-brand/60 group-hover:text-brand transition-colors" aria-hidden="true" />
                    <h3 className="text-xl font-bold mb-2">All Repositories</h3>
                    <p className="text-muted-foreground mb-6">Browse the complete index with live GitHub data, READMEs, and like buttons.</p>
                    <Link to="/projects" className="btn-primary">
                      Open Project Index
                    </Link>
                  </div>
                </GlassCard>
              </BentoItem>
            </BentoGrid>
          </Reveal>
        </div>
      </Section>

      {/* C Fundamentals Session */}
      <Section id="c-session" narrow>
        <Reveal>
          <p className="rule-label mb-2">03 / C Fundamentals</p>
          <h2 className="mb-8 text-3xl md:text-4xl">
            <RevealWords text="Interactive C" delay={80} step={55} />
            <br />
            <RevealWords text="in your browser" delay={140} step={55} className="text-brand" />
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <Suspense fallback={<ComponentSkeleton className="h-[400px]" />}>
            <CSession />
          </Suspense>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/c-fundamentals" className="btn-primary">
              <Terminal className="h-4 w-4" /> Full Session
            </Link>
            <a href="https://github.com/sagnikkhaze-lgtm/C-practice-fundamentals" target="_blank" rel="noreferrer" className="btn-secondary">
              <Github className="h-4 w-4" /> Repository
            </a>
          </div>
        </Reveal>
      </Section>

      {/* Blog */}
      <Section id="blog" narrow>
        <div className="flex flex-col gap-6">
          <Reveal>
            <p className="rule-label mb-2">04 / Writing</p>
            <h2 className="text-3xl md:text-4xl">
              <RevealWords text="Notes from the" delay={80} step={55} />
              <br />
              <RevealWords text="terminal" delay={140} step={55} className="text-brand" />
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <BlogSection />
            <Link to="/blog" className="btn-outline mt-4 w-fit">
              <BookOpen className="h-4 w-4" /> Read All Posts
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" narrow>
        <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5" as="aside">
            <GlassCard className="h-full">
              <p className="rule-label mb-3">05 / Contact</p>
              <h3 className="text-2xl font-bold mb-4">Start a conversation</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The enquiry form below lands directly in my inbox. 
                If you click "Enquire" on any project or C program, it pre-fills the subject.
              </p>
              <a href={`mailto:${site.email}`} className="btn-primary w-full">
                <Mail className="h-4 w-4" /> Email Directly
              </a>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                {site.email}
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={150} className="md:col-span-7">
            <GlassCard>
              <EnquiryForm />
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <Container narrow>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-sm font-bold">{site.name}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{site.college}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Built with Vite, React, TanStack Router, Tailwind CSS v4, and a lot of coffee.
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                © {new Date().getFullYear()} {site.name} — MIT licensed, open source.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end md:flex-row">
              <nav aria-label="Footer navigation">
                <ul className="flex flex-wrap gap-2">
                  {[
                    ["#about", "About"],
                    ["#projects", "Projects"],
                    ["#c-session", "C Session"],
                    ["#blog", "Blog"],
                    ["/now", "Now"],
                    ["#contact", "Contact"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="btn-ghost text-xs px-3 py-1.5"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="btn-ghost text-xs px-3 py-1.5 gap-1.5"
              >
                <ArrowUp className="h-3 w-3" /> Top
              </button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <Socials />
          </div>
        </Container>
      </footer>
    </main>
  );
}