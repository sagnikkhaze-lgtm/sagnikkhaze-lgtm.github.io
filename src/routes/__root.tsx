import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { Crosshair } from "@/components/Crosshair";
import { DotsMenu } from "@/components/DotsMenu";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { ThemeProvider, useTheme } from "@/lib/theme";
import { GlassButton } from "@/components/ui/glass";

import { AIChat } from "@/components/AIChat";
// Force AIChat to be included in bundle
// Force AIChat inclusion - side effect
import("@/components/AIChat").then(m => { window.__AIChat = m.AIChat; });

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center animate-in">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    console.error("[ErrorBoundary]", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center animate-in">
        <h1 className="text-xl font-semibold tracking-tight">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Try again
          </button>
          <Link to="/" className="btn-secondary">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function PendingComponent() {
  return (
    <div className="page-skeleton animate-fade-slide-up min-h-screen">
      <div className="h-6 w-32 animate-shimmer rounded" />
      <div className="h-10 w-64 animate-shimmer rounded" />
      <div className="grid gap-px border border-border bg-border md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="bg-card p-6">
            <div className="h-4 w-20 animate-shimmer rounded" />
            <div className="mt-4 h-6 w-48 animate-shimmer rounded" />
            <div className="mt-3 h-20 w-full animate-shimmer rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
  pendingComponent: PendingComponent,
});

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <GlassButton
      variant="secondary"
      size="sm"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="w-10 h-10 p-0"
    >
      {theme === "light" ? (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </GlassButton>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollTop / docHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}

function RootContent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <EnquiryProvider>
          <Crosshair />
          <DotsMenu />
          <ScrollProgress />

            <AIChat />
          
          <div className="noise-overlay" aria-hidden="true" />
          {/* Page transition: re-mount on route change triggers CSS animation */}
          <div key={pathname} className="animate-fade-slide-up min-h-screen">
            <Outlet />
          </div>
          <Toaster position="bottom-center" className="glass-strong" />
        </EnquiryProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function RootComponent() {
  return <RootContent />;
}