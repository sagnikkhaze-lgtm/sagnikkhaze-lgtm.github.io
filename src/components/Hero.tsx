import { useEffect, useRef, useState } from "react";
import { Github, ArrowDown, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { Socials } from "@/components/Socials";
import { Reveal, RevealWords } from "@/components/Reveal";
import { useScrollY } from "@/components/ScrollProgress";
import { GlassButton, Tag, GlassCard } from "@/components/ui/glass";

function useTypewriter(text: string, speed = 45, startDelay = 800) {
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);

  return { display, done: display.length === text.length };
}

function FloatingOrb({
  className,
  delay = "0s",
  color = "brand",
}: {
  className: string;
  delay?: string;
  color?: "brand" | "accent" | "muted";
}) {
  const colors = {
    brand: "from-brand/20 via-brand/5 to-transparent",
    accent: "from-accent/20 via-accent/5 to-transparent",
    muted: "from-muted-foreground/10 via-transparent to-transparent",
  };

  return (
    <div
      aria-hidden
      className={`
        pointer-events-none absolute -z-10 rounded-full 
        bg-gradient-to-br ${colors[color]}
        blur-3xl opacity-60 ${className}
      `}
      style={{ animationDelay: delay }}
    />
  );
}

export function Hero() {
  const scrollY = useScrollY();
  const fade = Math.max(0, 1 - scrollY / 600);
  const { display: roleText, done: typeDone } = useTypewriter(site.role);

  return (
    <header className="relative overflow-hidden border-b border-border min-h-[90vh] flex items-center">
      {/* Atmospheric orbs */}
      <FloatingOrb
        className="top-1/4 right-10 h-96 w-96 md:h-[500px] md:w-[500px] animate-float"
        delay="0s"
        color="brand"
      />
      <FloatingOrb
        className="bottom-1/4 left-10 h-64 w-64 md:h-80 md:w-80 animate-float-slow"
        delay="2s"
        color="accent"
      />
      <FloatingOrb
        className="top-1/2 left-1/4 h-48 w-48 animate-float"
        delay="4s"
        color="muted"
      />

      {/* Subtle grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--color-border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          transform: `translate3d(0, ${scrollY * 0.1}px, 0)`,
        }}
      />

      <div className="container-narrow">
        <div
          className="w-full py-16 md:py-24"
          style={{ opacity: fade, transform: `translate3d(0, ${scrollY * 0.05}px, 0)` }}
        >
          <Reveal direction="up" duration={600}>
            <div className="flex items-center gap-3 mb-6">
              <Tag>Software Developer</Tag>
              <Tag variant="outline">{site.college}</Tag>
            </div>
          </Reveal>

          <Reveal direction="up" duration={600} delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
              <RevealWords text="SAGNIK" className="block" />
              <RevealWords text="NAG" className="block" delay={120} />
            </h1>
          </Reveal>

          <Reveal direction="up" duration={600} delay={200} className="mt-8 max-w-2xl">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-mono">
              <span>{roleText}</span>
              <span
                className={`inline-block w-[2px] h-[1.1em] ml-1 align-text-bottom ${typeDone ? "animate-pulse" : ""}`}
                style={{
                  backgroundColor: "var(--color-brand)",
                  animation: typeDone ? undefined : "blinkCaret 0.75s step-end infinite",
                }}
              />
            </p>
          </Reveal>

          <Reveal direction="up" duration={600} delay={300} className="mt-10 flex flex-wrap gap-2">
            {site.stack.map((s, i) => (
              <Tag key={s} className="animate-in animate-in-delay-1">
                {s}
              </Tag>
            ))}
          </Reveal>

          <Reveal direction="up" duration={600} delay={400} className="mt-10 flex flex-wrap gap-3">
            <GlassButton size="lg" asChild>
              <Link href="#projects" className="w-full h-full">
                <ArrowDown className="h-4 w-4 mr-2" aria-hidden="true" />
                Explore Work
              </Link>
            </GlassButton>
            <GlassButton variant="secondary" size="lg" asChild>
              <Link to="/now" className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> Now
              </Link>
            </GlassButton>
            <GlassButton variant="secondary" size="lg" asChild>
              <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </GlassButton>
          </Reveal>

          <Reveal direction="up" duration={600} delay={500} className="mt-12">
            <Socials />
          </Reveal>

          {/* Scroll indicator */}
          <Reveal delay={800} className="mt-16">
            <button
              type="button"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-ghost flex items-center gap-2 text-muted-foreground hover:text-foreground group"
              aria-label="Scroll to about"
            >
              <span className="font-mono text-xs uppercase tracking-wider">Scroll</span>
              <ArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </div>
    </header>
  );
}