import { useEffect, useRef, useState } from "react";
import { GlassCard } from "@/components/ui/glass";

interface HeatmapData {
  date: string;
  count: number;
}

export function GitHubHeatmap({ username = "sagnikkhaze-lgtm", year = new Date().getFullYear() }: { username?: string; year?: number }) {
  const [data, setData] = useState<HeatmapData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    async function fetchContributions() {
      try {
        // Use GitHub's public contributions API (via a proxy or direct)
        // For now, we'll generate mock data structure and fetch from GitHub's contributions calendar
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`);
        if (!response.ok) throw new Error("Failed to fetch contributions");
        const result = await response.json();
        
        const contributions = result.contributions || [];
        setData(contributions);
      } catch (err) {
        console.warn("Heatmap fetch failed:", err);
        setError("Unable to load contribution data");
      } finally {
        setLoading(false);
      }
    }

    fetchContributions();
  }, [username, year]);

  const getColor = (count: number) => {
    if (count === 0) return "var(--color-border)";
    if (count <= 3) return "oklch(0.52 0.18 195 / 0.3)";
    if (count <= 6) return "oklch(0.52 0.18 195 / 0.5)";
    if (count <= 10) return "oklch(0.52 0.18 195 / 0.7)";
    return "oklch(0.52 0.18 195)";
  };

  const getTooltip = (date: string, count: number) => {
    const d = new Date(date);
    return `${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}: ${count} contribution${count !== 1 ? "s" : ""}`;
  };

  if (loading) {
    return (
      <GlassCard className="p-6">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 rounded-full bg-brand/20 animate-pulse" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">Loading contributions...</p>
        </div>
      </GlassCard>
    );
  }

  if (error) {
    return (
      <GlassCard className="p-6 text-center">
        <p className="text-sm text-muted-foreground">{error}</p>
      </GlassCard>
    );
  }

  // Calculate weeks
  const startOfYear = new Date(year, 0, 1);
  const endOfYear = new Date(year, 11, 31);
  const startDay = startOfYear.getDay(); // 0 = Sunday
  const totalDays = Math.floor((endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const totalWeeks = Math.ceil((startDay + totalDays) / 7);

  // Create a map for quick lookup
  const dataMap = new Map(data.map((d) => [d.date, d.count]));

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthPositions: number[] = [];
  let currentMonth = -1;

  return (
    <GlassCard className="p-6 overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold">Contribution Graph</h3>
        <span className="text-sm font-mono text-muted-foreground">{year}</span>
      </div>

      <div className="flex items-start gap-3" role="img" aria-label={`GitHub contribution heatmap for ${year}`}>
        {/* Day labels */}
        <div className="flex flex-col justify-between h-[224px] px-2 text-[10px] font-mono text-muted-foreground select-none">
          <span>Sun</span>
          <span className="my-auto">Mon</span>
          <span className="my-auto">Tue</span>
          <span className="my-auto">Wed</span>
          <span className="my-auto">Thu</span>
          <span className="my-auto">Fri</span>
          <span>Sat</span>
        </div>

        {/* Heatmap grid */}
        <svg
          ref={svgRef}
          width={totalWeeks * 14 + 20}
          height="224"
          className="flex-shrink-0"
        >
          {/* Month labels */}
          {months.map((month, i) => {
            const firstDayOfMonth = new Date(year, i, 1);
            const weekOfYear = Math.ceil((firstDayOfMonth.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24 * 7)) + 1;
            if (weekOfYear !== currentMonth) {
              currentMonth = weekOfYear;
              return (
                <text
                  key={month}
                  x={weekOfYear * 14 + 2}
                  y="-4"
                  className="text-[10px] font-mono text-muted-foreground"
                >
                  {month}
                </text>
              );
            }
            return null;
          })}

          {/* Contribution squares */}
          {Array.from({ length: totalWeeks }).map((_, week) => (
            <g key={week}>
              {Array.from({ length: 7 }).map((_, day) => {
                const dayIndex = week * 7 + day - startDay;
                if (dayIndex < 0 || dayIndex >= totalDays) return null;

                const date = new Date(startOfYear);
                date.setDate(date.getDate() + dayIndex);
                const dateStr = date.toISOString().split("T")[0];
                const count = dataMap.get(dateStr) || 0;
                const isFuture = date > new Date();

                return (
                  <rect
                    key={dateStr}
                    x={week * 14 + 2}
                    y={day * 14 + 2}
                    width="11"
                    height="11"
                    rx="2"
                    fill={isFuture ? "var(--color-border)" : getColor(count)}
                    data-count={count}
                    data-date={dateStr}
                    aria-label={getTooltip(dateStr, count)}
                    className="transition-colors duration-200 hover:opacity-80 cursor-help"
                  />
                );
              })}
            </g>
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 text-xs font-mono text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded"
              style={{ backgroundColor: i === 0 ? "var(--color-border)" : getColor(i * 3) }}
            />
          ))}
        </div>
        <span>More</span>
        <span className="ml-auto">
          {data.reduce((sum, d) => sum + d.count, 0)} total
        </span>
      </div>
    </GlassCard>
  );
}