import type { LucideIcon } from "lucide-react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CircleCheckBig,
  Layers,
  Loader,
  TriangleAlert,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StatCardData } from "@/types";

interface StatCardConfig {
  icon: LucideIcon;
  /** Tailwind classes for the icon chip. */
  chipClass: string;
}

const CARD_CONFIG: Record<string, StatCardConfig> = {
  total: { icon: Layers, chipClass: "bg-primary/15 text-primary" },
  completed: { icon: CircleCheckBig, chipClass: "bg-success/15 text-success" },
  "in-progress": { icon: Loader, chipClass: "bg-info/15 text-info" },
  overdue: { icon: TriangleAlert, chipClass: "bg-destructive/15 text-destructive" },
};

function TrendIcon({ trend }: { trend: StatCardData["trend"] }) {
  if (trend === "up") return <ArrowUpRight className="size-3.5" aria-hidden />;
  if (trend === "down") return <ArrowDownRight className="size-3.5" aria-hidden />;
  return <ArrowRight className="size-3.5" aria-hidden />;
}

export function StatCard({ stat }: { stat: StatCardData }) {
  const config = CARD_CONFIG[stat.key] ?? CARD_CONFIG.total;
  const Icon = config.icon;

  const sentimentClass =
    stat.sentiment === "positive"
      ? "text-success"
      : stat.sentiment === "negative"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <Card className="gap-0 py-0 shadow-none transition-shadow hover:shadow-md">
      <CardContent className="flex items-start justify-between gap-3 p-5 pb-0">
        <div className="space-y-2.5">
          <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {stat.value.toLocaleString("en-US")}
          </p>
        </div>
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg",
            config.chipClass
          )}
          aria-hidden
        >
          <Icon className="size-5" />
        </span>
      </CardContent>
      <CardContent className="flex items-center gap-1.5 p-5 pt-2.5">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums",
            sentimentClass
          )}
        >
          <TrendIcon trend={stat.trend} />
          {stat.change > 0 ? "+" : ""}
          {stat.change}%
        </span>
        <span className="text-xs text-muted-foreground">{stat.hint}</span>
      </CardContent>
    </Card>
  );
}
