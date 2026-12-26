"use client";

import { useEffect, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GithubGraphProps {
  account: string;
  months?: number;
  variant?: "green" | "violet" | "blue" | "orange";
  animation?: "cascade" | "none";
  animationSpeed?: number;
  cellSize?: number;
  cellGap?: number;
  cellRadius?: number;
  ambientEffect?: "twinkle" | "none";
  ambientIntensity?: number;
  showLegend?: boolean;
}

const PALETTES: Record<string, string[]> = {
  green: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  violet: ["#e8e0f0", "#d4c4f0", "#a78bfa", "#7c3aed", "#5b21b6"],
  blue: ["#e0e8f4", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"],
  orange: ["#f0e8dc", "#fed7aa", "#fb923c", "#f97316", "#c2410c"],
};

export function GithubGraph({
  account,
  months = 12,
  variant = "green",
  cellSize = 12,
  cellRadius = 3,
  showLegend = true,
}: GithubGraphProps) {
  const [weeks, setWeeks] = useState<ContributionDay[][]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const colors = PALETTES[variant] ?? PALETTES.green;

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${account}?y=last`
        );
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        const all: ContributionDay[] = data.contributions ?? [];

        const grouped: ContributionDay[][] = [];
        let week: ContributionDay[] = [];
        for (const day of all) {
          week.push(day);
          if (week.length === 7) {
            grouped.push(week);
            week = [];
          }
        }
        if (week.length) grouped.push(week);

        setWeeks(grouped);
        setTotal(all.reduce((s, d) => s + d.count, 0));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [account]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="w-5 h-5 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-text-muted py-4 text-center">Failed to load GitHub contributions</p>;
  }

  const maxWeeks = Math.min(weeks.length, Math.ceil((months / 12) * 52));

  return (
    <div>
      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {weeks.slice(-maxWeeks).map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => (
              <div
                key={day.date}
                title={`${day.count} contributions on ${day.date}`}
                style={{
                  width: cellSize,
                  height: cellSize,
                  borderRadius: cellRadius,
                  backgroundColor: colors[day.level] ?? colors[0],
                  border: day.level === 0 ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {showLegend && (
        <div className="flex items-center gap-1.5 mt-3 justify-end">
          <span className="text-xs text-text-muted">Less</span>
          {colors.map((c, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: c }}
            />
          ))}
          <span className="text-xs text-text-muted">More</span>
        </div>
      )}

      {total > 0 && (
        <p className="text-xs text-text-muted mt-2">
          {total.toLocaleString()} contributions in the last year
        </p>
      )}
    </div>
  );
}
