import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { Crosshair } from "@/components/Crosshair";
import { DotsMenu } from "@/components/DotsMenu";
import { EnquiryProvider } from "@/components/EnquiryProvider";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

/** Shimmer skeleton shown while lazy routes load */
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

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
    pendingComponent: PendingComponent,
  },
);

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();

  return (
    <QueryClientProvider client={queryClient}>
      <EnquiryProvider>
        <Crosshair />
        <DotsMenu />
        {/* Page transition: re-mount on route change triggers CSS animation */}
        <div key={pathname} className="animate-fade-slide-up">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </div>
        <Toaster position="bottom-center" />
      </EnquiryProvider>
    </QueryClientProvider>
  );
}
