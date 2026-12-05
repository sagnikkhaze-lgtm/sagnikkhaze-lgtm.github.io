import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  hover?: boolean;
  pane?: boolean;
  children: ReactNode;
}

export const Glass = forwardRef<HTMLDivElement, GlassProps>(
  ({ className, strong = false, hover = false, pane = false, children, ...props }, ref) => {
    const base = pane
      ? "glass-pane"
      : strong
      ? "glass-strong"
      : hover
      ? "glass-hover"
      : "glass";

    return (
      <div
        ref={ref}
        className={cn(base, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Glass.displayName = "Glass";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padded?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, padded = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("glass-card", padded && "p-6", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
  children: ReactNode;
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = "primary", size = "md", loading = false, asChild = false, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      ghost: "btn-ghost",
      outline: "btn-outline",
    };

    const sizes = {
      sm: "px-3 py-2 text-[0.6875rem]",
      md: "px-4 py-2.5 text-[0.75rem]",
      lg: "px-6 py-3 text-[0.8125rem]",
    };

    // When asChild is true, we can't use Slot with multiple children (loading + children)
    // So we render the loading state differently when asChild is true
    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={cn("btn", variants[variant], sizes[size], className)}
          disabled={disabled || loading}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        className={cn("btn", variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
  children: ReactNode;
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(variant === "outline" ? "tag-outline" : "tag", className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Tag.displayName = "Tag";

export interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const BentoGrid = forwardRef<HTMLDivElement, BentoGridProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("bento-grid", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

BentoGrid.displayName = "BentoGrid";

export interface BentoItemProps extends HTMLAttributes<HTMLDivElement> {
  span?: 1 | 2 | 3 | 4;
  rowSpan?: 1 | 2 | 3;
  children: ReactNode;
}

export const BentoItem = forwardRef<HTMLDivElement, BentoItemProps>(
  ({ className, span = 1, rowSpan = 1, children, ...props }, ref) => {
    const spanClasses = span > 1 ? `bento-span-${span}` : "";
    const rowSpanClasses = rowSpan > 1 ? `bento-row-${rowSpan}` : "";

    return (
      <div
        ref={ref}
        className={cn("bento-item", spanClasses, rowSpanClasses, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

BentoItem.displayName = "BentoItem";

export interface SectionProps extends HTMLAttributes<HTMLSectionElement> {
  children: ReactNode;
  narrow?: boolean;
}

export const Section = forwardRef<HTMLSectionElement, SectionProps>(
  ({ className, children, narrow = false, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("section", narrow && "container-narrow", !narrow && "container-wide", className)}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  narrow?: boolean;
  children: ReactNode;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, narrow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(narrow ? "container-narrow" : "container-wide", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";
