import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "sn-liked-items";

function likedSet(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
}

export function LikeButton({ itemId, className }: { itemId: string; className?: string }) {
  const [count, setCount] = useState<number>(0);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setLiked(likedSet().has(itemId));
    // Local-only count (persisted in localStorage)
    const stored = localStorage.getItem(`like-count-${itemId}`);
    if (stored) setCount(parseInt(stored, 10));
  }, [itemId]);

  async function like(e: React.MouseEvent) {
    e.stopPropagation();
    if (liked || busy) return;
    setBusy(true);
    setCount((c) => c + 1);
    setLiked(true);
    const set = likedSet();
    set.add(itemId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    localStorage.setItem(`like-count-${itemId}`, String(count + 1));
    setBusy(false);
  }

  return (
    <button
      type="button"
      onClick={like}
      aria-label={liked ? "Liked" : "Like"}
      aria-pressed={liked}
      className={cn(
        "snap-transition inline-flex items-center gap-1.5 border border-border px-2 py-1 font-mono text-xs text-muted-foreground hover:border-border-strong hover:text-foreground",
        liked && "border-border-strong text-foreground",
        className,
      )}
    >
      <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
      {count}
    </button>
  );
}