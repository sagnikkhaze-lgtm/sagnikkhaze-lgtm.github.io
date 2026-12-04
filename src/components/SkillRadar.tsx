import { useEffect, useRef, useState } from "react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { GlassCard, Tag } from "@/components/ui/glass";

interface SkillData {
  skill: string;
  level: number;
  category: "language" | "framework" | "tool" | "concept";
  color: string;
}

const skillData: SkillData[] = [
  // Languages
  { skill: "C", level: 85, category: "language", color: "oklch(0.52 0.18 195)" },
  { skill: "Python", level: 80, category: "language", color: "oklch(0.68 0.15 85)" },
  { skill: "Java", level: 70, category: "language", color: "oklch(0.55 0.18 35)" },
  { skill: "JavaScript/TS", level: 75, category: "language", color: "oklch(0.72 0.15 65)" },
  { skill: "Rust", level: 40, category: "language", color: "oklch(0.55 0.18 35)" },

  // Frameworks/Libraries
  { skill: "React", level: 78, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "TanStack Router", level: 75, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "Tailwind CSS", level: 82, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "LangChain", level: 70, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "Gradio", level: 65, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "Firebase/Firestore", level: 72, category: "framework", color: "oklch(0.58 0.22 220)" },
  { skill: "Vite", level: 80, category: "framework", color: "oklch(0.58 0.22 220)" },

  // Tools
  { skill: "Git", level: 85, category: "tool", color: "oklch(0.55 0.18 35)" },
  { skill: "VS Code", level: 90, category: "tool", color: "oklch(0.55 0.18 35)" },
  { skill: "Linux/macOS", level: 82, category: "tool", color: "oklch(0.55 0.18 35)" },
  { skill: "Docker", level: 60, category: "tool", color: "oklch(0.55 0.18 35)" },

  // Concepts
  { skill: "Memory Management", level: 80, category: "concept", color: "oklch(0.72 0.15 65)" },
  { skill: "Data Structures", level: 78, category: "concept", color: "oklch(0.72 0.15 65)" },
  { skill: "Algorithms", level: 72, category: "concept", color: "oklch(0.72 0.15 65)" },
  { skill: "Prompt Engineering", level: 70, category: "concept", color: "oklch(0.72 0.15 65)" },
  { skill: "System Design", level: 65, category: "concept", color: "oklch(0.72 0.15 65)" },
];

const categoryColors = {
  language: "oklch(0.52 0.18 195)",
  framework: "oklch(0.58 0.22 220)",
  tool: "oklch(0.55 0.18 35)",
  concept: "oklch(0.72 0.15 65)",
};

const categoryLabels = {
  language: "Languages",
  framework: "Frameworks",
  tool: "Tools",
  concept: "Concepts",
};

export function SkillRadar() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const maxLevel = Math.max(...skillData.map((s) => s.level));

  // Group by category for legend
  const categories = [...new Set(skillData.map((s) => s.category))];

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold">Skill Radar</h3>
        <Tag variant="outline" className="text-xs">
          Self-assessed • {skillData.length} skills
        </Tag>
      </div>

      <div className="relative h-[380px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart
            cx="50%"
            cy="50%"
            outerRadius="75%"
            data={skillData}
            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          >
            <PolarGrid
              gridType="polygon"
              radialLines={false}
              stroke="var(--color-border)"
              strokeDasharray="4 4"
            />
            <PolarAngleAxis
              dataKey="skill"
              fontSize={10}
              fontFamily="JetBrains Mono, monospace"
              tick={{ fill: "var(--color-muted-foreground)", fontWeight: 500 }}
              tickMargin={10}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tickCount={5}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 9 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as SkillData;
                  return (
                    <div className="glass-strong p-3 rounded-lg text-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-bold">{item.skill}</span>
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {categoryLabels[item.category as keyof typeof categoryLabels]} • {item.level}%
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingRight: 20 }}
              formatter={(value) => (
                <>
                  <span
                    className="w-2 h-2 rounded-full inline-block mr-2"
                    style={{ backgroundColor: categoryColors[value as keyof typeof categoryColors] }}
                  />
                  {categoryLabels[value as keyof typeof categoryLabels]}
                </>
              )}
            />
            <Radar
              name="Skills"
              dataKey="level"
              stroke="var(--color-brand)"
              strokeWidth={2}
              fill="var(--color-brand-muted)"
              fillOpacity={animated ? 0.15 : 0}
              dot={false}
              animationDuration={1200}
              animationEasing="easeOutQuart"
              onMouseEnter={(e) => {
                const skill = (e.target as any).__data__?.skill;
                if (skill) setHoveredSkill(skill);
              }}
              onMouseLeave={() => setHoveredSkill(null)}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Hovered skill detail */}
        {hoveredSkill && (
          <div
            className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-auto md:top-4 md:w-64 glass-strong p-3 rounded-lg animate-fade-in"
            style={{ pointerEvents: "none" }}
          >
            <p className="font-bold text-sm">{hoveredSkill}</p>
            <p className="text-xs text-muted-foreground">
              {skillData.find((s) => s.skill === hoveredSkill)?.level}% proficiency
            </p>
          </div>
        )}
      </div>

      {/* Category breakdown */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div key={cat} className="glass p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: categoryColors[cat as keyof typeof categoryColors] }}
              />
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                {categoryLabels[cat as keyof typeof categoryLabels]}
              </span>
            </div>
            <div className="space-y-1.5">
              {skillData
                .filter((s) => s.category === cat)
                .sort((a, b) => b.level - a.level)
                .map((skill) => (
                  <div key={skill.skill} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{skill.skill}</span>
                    <div className="flex items-center gap-2 w-32">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: animated ? `${skill.level}%` : "0%",
                            backgroundColor: skill.color,
                          }}
                        />
                      </div>
                      <span className="font-mono font-bold text-[10px] w-10 text-right">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}