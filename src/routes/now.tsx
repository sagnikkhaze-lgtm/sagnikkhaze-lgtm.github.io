import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, MapPin, Code2, BookOpen, Brain, Coffee, Music, Gamepad2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { GlassCard, GlassButton, Tag, Section, Container } from "@/components/ui/glass";
import { site } from "@/lib/site";

export const Route = createFileRoute("/now")({
  head: () => ({
    meta: [
      { title: "Now — Sagnik Nag" },
      {
        name: "description",
        content: "What Sagnik Nag is currently focused on — learning, building, reading, and listening to.",
      },
      { property: "og:title", content: "Now — Sagnik Nag" },
      { property: "og:description", content: "Currently learning, building, reading, and listening to." },
    ],
  }),
  component: NowPage,
});

function NowPage() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => date.toLocaleTimeString("en-US", { hour12: false });
  const formatDate = (date: Date) => date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const nowItems = [
    {
      category: "Learning",
      icon: Brain,
      color: "brand",
      items: [
        "Rust — ownership, lifetimes, async",
        "eBPF — kernel tracing, XDP",
        "Compiler design — parsing, IR, optimization",
      ],
    },
    {
      category: "Building",
      icon: Code2,
      color: "accent",
      items: [
        "C fundamentals playground (this site)",
        "Rust CLI tool for dependency analysis",
        "Local-first note-taking app (Tauri + SQLite)",
      ],
    },
    {
      category: "Reading",
      icon: BookOpen,
      color: "brand",
      items: [
        "\"Crafting Interpreters\" — Bob Nystrom",
        "\"Systems Performance\" — Brendan Gregg",
        "Papers: eBPF, io_uring, WASM runtimes",
      ],
    },
    {
      category: "Listening",
      icon: Music,
      color: "accent",
      items: [
        "Corecursive podcast",
        "Two's Complement (systems programming)",
        "Spotify: synthwave while coding",
      ],
    },
  ];

  const footerItems = [
    { icon: Coffee, label: "Coffee count", value: "3 today" },
    { icon: Gamepad2, label: "Current game", value: "Factorio (Space Age)" },
    { icon: MapPin, label: "Location", value: "Kolkata, India" },
    { icon: Calendar, label: "Timezone", value: "IST (UTC+5:30)" },
  ];

  return (
    <main className="min-h-screen py-16 font-mono">
      <Container narrow>
        {/* Header */}
        <Reveal className="mb-12">
          <Link to="/" className="btn-ghost mb-6">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
            <div>
              <p className="rule-label mb-2">/now</p>
              <h1 className="text-3xl md:text-4xl font-bold">
                <span className="text-brand">sagnik@portfolio</span>:~<span className="text-muted-foreground">$</span> now
              </h1>
            </div>
            <div className="text-right sm:text-left">
              <p className="text-sm text-muted-foreground">Last updated: {formatDate(time)}</p>
              <p className="text-xl font-bold tabular-nums" aria-live="polite">{formatTime(time)}</p>
            </div>
          </div>
        </Reveal>

        {/* Main sections */}
        <Reveal delay={100}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {nowItems.map((section, index) => (
              <NowSection key={section.category} section={section} index={index} />
            ))}
          </div>
        </Reveal>

        {/* Footer stats */}
        <Reveal delay={200} className="mt-10">
          <GlassCard className="p-6">
            <h2 className="rule-label mb-4">System Info</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {footerItems.map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 glass rounded-lg">
                  <item.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="font-bold text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        {/* Command prompt */}
        <Reveal delay={300} className="mt-10">
          <GlassCard className="p-6">
            <div className="flex items-baseline gap-2">
              <span className="text-brand">sagnik@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-accent">~</span>
              <span className="text-muted-foreground">$</span>
              <span className="text-brand ml-2">_</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Inspired by <a href="https://nownownow.com/about" target="_blank" rel="noreferrer" className="underline hover:text-brand">nownownow.com</a> — 
              a movement started by Derek Sivers. 
              <br />
              Last updated: {formatDate(time)} • This page updates in real-time.
            </p>
          </GlassCard>
        </Reveal>
      </Container>
    </main>
  );
}

interface NowSectionProps {
  section: {
    category: string;
    icon: React.ComponentType<{ className?: string }>;
    color: "brand" | "accent";
    items: string[];
  };
  index: number;
}

function NowSection({ section, index }: NowSectionProps) {
  const Icon = section.icon;
  const colorClasses = section.color === "brand" ? "text-brand border-brand/30" : "text-accent border-accent/30";

  return (
    <GlassCard className="h-full flex flex-col p-6 relative overflow-hidden" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0" aria-hidden="true" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-lg bg-brand/10 ${colorClasses}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-bold text-lg">{section.category}</h3>
        </div>

        <ul className="space-y-3 flex-1">
          {section.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed group">
              <span className={`flex-shrink-0 mt-1 h-1.5 w-1.5 rounded-full ${section.color === "brand" ? "bg-brand/50" : "bg-accent/50"} group-hover:scale-125 transition-transform`} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </GlassCard>
  );
}