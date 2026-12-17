import { TrendingUp } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ProductivitySummary } from "@/types";

/**
 * Productivity completion ring rendered with a lightweight SVG
 * (no chart library needed for a single arc).
 */
export function ProductivityCard({ productivity }: { productivity: ProductivitySummary }) {
  const { percent, completed, total, change } = productivity;
  const radius = 54;
  const stroke = 11;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Productivity</CardTitle>
        <CardDescription>Completion rate for this period</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 pb-6">
        <div className="relative" role="img" aria-label={`Productivity ${percent}%`}>
          <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
            <defs>
              <linearGradient id="productivity-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C5CFC" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              strokeWidth={stroke}
              style={{ stroke: "var(--muted)" }}
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="url(#productivity-gradient)"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold tracking-tight tabular-nums">{percent}%</span>
            <span className="text-xs text-muted-foreground">completed</span>
          </div>
        </div>

        <div className="flex w-full items-center justify-between text-sm">
          <span className="text-muted-foreground">
            <span className="font-semibold text-foreground tabular-nums">{completed}</span> of{" "}
            <span className="tabular-nums">{total}</span> tasks
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success tabular-nums"
            )}
          >
            <TrendingUp className="size-3.5" aria-hidden />+{change}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
