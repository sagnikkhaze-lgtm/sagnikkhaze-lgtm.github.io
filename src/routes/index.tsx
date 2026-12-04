import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, ArrowUp } from "lucide-react";
import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { Reveal, RevealWords } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { repos } from "@/data/repos";
import { cPrograms } from "@/data/cPrograms";
import { ProjectsDeck } from "@/components/ProjectsDeck";
import { CSession } from "@/components/CSession";
import { EnquiryForm } from "@/components/EnquiryForm";
import { BlogSection } from "@/components/BlogSection";
import { Socials } from "@/components/Socials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sagnik Nag — Software Developer Portfolio" },
      {
        name: "description",
        content:
          "Sagnik Nag builds in C, Python and Java. Browse the project deck, run the C fundamentals session, and send an enquiry.",
      },
      { property: "og:title", content: "Sagnik Nag — Software Developer Portfolio" },
      {
        property: "og:description",
        content: "Project deck, interactive C fundamentals session and direct enquiry line.",
      },
      { property: "og:url", content: "https://sagnikkhaze-lgtm.github.io/sagnikkk.me" },
      { property: "og:image", content: "https://avatars.githubusercontent.com/u/sagnikkhaze-lgtm" },
    ],
  }),
  component: Home,
});

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border px-5 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="right" duration={520}>
          <p className="rule-label mb-2">{label}</p>
        </Reveal>
        <h2 className="mb-8 text-2xl font-bold md:text-3xl">
          <RevealWords text={title} delay={80} step={55} />
        </h2>
        <Reveal delay={200} blur={false}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <Hero />

      <Section id="about" label="01 / About" title="Who is behind the commits">
        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          <div className="bg-card p-6 md:col-span-2">
            <p className="text-sm leading-relaxed text-muted-foreground">
              I'm Sagnik Nag, a software developer studying at {site.college}. My public work spans low-level C
              systems programming—pointers, structs, dynamic memory, and file I/O—up to applied GenAI tools built with
              Python, LangChain, and Gradio. Every repository ships with full documentation, clean architecture, and
              locked dependencies.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              I have {repos.length} public repositories and {cPrograms.length} C programs documented below, five of which
              you can execute right here in your browser.
            </p>
          </div>
          <div className="bg-card p-6">
            <p className="rule-label mb-3">Tools:</p>
            <ul className="space-y-1.5 font-mono text-xs text-muted-foreground">
              {site.tools.map((t) => (
                <li key={t}>• {t}</li>
              ))}
              <li>• macOS</li>
            </ul>
            <p className="rule-label mt-6 mb-3">Links</p>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="block font-mono text-xs text-foreground underline underline-offset-4"
            >
              github.com/sagnikkhaze-lgtm
            </a>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 block font-mono text-xs text-foreground underline underline-offset-4"
            >
              {site.email}
            </a>
          </div>
        </div>
      </Section>

      <Section id="projects" label="02 / Projects" title="Every repository, as a deck">
        <ProjectsDeck />
        <Link
          to="/projects"
          className="snap-transition mt-2 inline-block border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-border-strong"
        >
          Open full project index
        </Link>
      </Section>

      <Section id="c-session" label="03 / C Fundamentals" title="Run it, or walk through it">
        <CSession />
        <Link
          to="/c-fundamentals"
          className="snap-transition mt-2 inline-block border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-border-strong"
        >
          Open the session full screen
        </Link>
      </Section>

      <Section id="blog" label="04 / Blog" title="Notes, straight from GitHub">
        <BlogSection />
        <Link
          to="/blog"
          className="snap-transition mt-2 inline-block border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-border-strong"
        >
          Open the blog
        </Link>
      </Section>

      <Section id="contact" label="05 / Contact" title="Enquire about anything here">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <div className="bg-card p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Pressing “Enquire” on any project or program quotes it here automatically. Messages are stored and
              reach Sagnik at <span className="text-foreground">{site.email}</span>.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="snap-transition mt-6 inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs hover:border-border-strong"
            >
              <Mail className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
          <div className="bg-card p-6">
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <footer className="border-t border-border px-5 py-10 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {/* Left column: identity */}
          <div>
            <p className="font-mono text-sm font-bold text-foreground">{site.name}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">{site.college}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Built with Vite, React, TanStack Router and Tailwind CSS.
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>

          {/* Right column: quick nav + back to top */}
          <div className="flex flex-col items-start gap-4 md:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-px border border-border bg-border">
                {[
                  ["#about", "About"],
                  ["#projects", "Projects"],
                  ["#c-session", "C Session"],
                  ["#blog", "Blog"],
                  ["#contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={href} className="bg-card">
                    <a
                      href={href}
                      className="snap-transition inline-block px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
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
              className="snap-transition inline-flex items-center gap-1.5 border border-border px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:border-border-strong hover:text-foreground"
            >
              <ArrowUp className="h-3 w-3" /> Back to top
            </button>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-6xl border-t border-border pt-6">
          <Socials />
        </div>
      </footer>
    </main>
  );
}
