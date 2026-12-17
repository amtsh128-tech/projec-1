"use client";

import * as React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  ListChecks,
  CheckCircle2,
  Loader2,
  AlertOctagon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/lib/i18n";
import { useCountUp } from "@/lib/hooks";
import { stats } from "@/lib/data";

interface StatConfig {
  key: string;
  value: number;
  change: number;
  icon: React.ElementType;
  gradient: string;
  glow: string;
}

const statConfigs: StatConfig[] = [
  {
    key: "stats.totalTasks",
    value: stats.totalTasks,
    change: stats.totalChange,
    icon: ListChecks,
    gradient: "from-[#7866FF] to-[#5B9CFF]",
    glow: "group-hover:shadow-[0_12px_36px_rgba(120,102,255,0.4)]",
  },
  {
    key: "stats.completedTasks",
    value: stats.completedTasks,
    change: stats.completedChange,
    icon: CheckCircle2,
    gradient: "from-[#3ECF8E] to-[#54D6E8]",
    glow: "group-hover:shadow-[0_12px_36px_rgba(62,207,142,0.4)]",
  },
  {
    key: "stats.inProgress",
    value: stats.inProgress,
    change: stats.inProgressChange,
    icon: Loader2,
    gradient: "from-[#54D6E8] to-[#5B9CFF]",
    glow: "group-hover:shadow-[0_12px_36px_rgba(84,214,232,0.4)]",
  },
  {
    key: "stats.overdueTasks",
    value: stats.overdue,
    change: stats.overdueChange,
    icon: AlertOctagon,
    gradient: "from-[#FF6B81] to-[#FF8A9B]",
    glow: "group-hover:shadow-[0_12px_36px_rgba(255,107,129,0.4)]",
  },
];

function StatCard({ config, index }: { config: StatConfig; index: number }) {
  const { t, formatNumber } = usePreferences();
  const animated = useCountUp(config.value, 900 + index * 120);
  const Icon = config.icon;
  const isPositive = config.change >= 0;
  // For overdue tasks, a decrease is good
  const isGood = config.key === "stats.overdueTasks" ? !isPositive : isPositive;

  return (
    <div
      className={cn(
        "glass-card glass-hover group relative overflow-hidden p-5 animate-slide-up",
        `stagger-${index + 1}`
      )}
    >
      {/* Decorative gradient blob */}
      <div
        className={cn(
          "pointer-events-none absolute -end-8 -top-8 size-28 rounded-full bg-gradient-to-br opacity-[0.14] blur-2xl transition-opacity duration-500 group-hover:opacity-25",
          config.gradient
        )}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] font-medium text-text-secondary">{t(config.key)}</p>
          <p className="mt-2 text-[2rem] font-bold leading-none tracking-tight text-text-primary tabular-nums">
            {formatNumber(animated)}
          </p>
        </div>
        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-shadow duration-500",
            config.gradient,
            config.glow
          )}
        >
          <Icon className="size-5" strokeWidth={2.2} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold",
            isGood
              ? "bg-[#3ECF8E]/12 text-[#1FA971] dark:text-[#5FE3AE]"
              : "bg-[#FF6B81]/12 text-[#D8445C] dark:text-[#FF8FA0]"
          )}
        >
          {isPositive ? (
            <ArrowUpRight className="size-3" />
          ) : (
            <ArrowDownRight className="size-3" />
          )}
          {Math.abs(config.change)}%
        </span>
        <span className="text-xs text-text-secondary">{t("stats.vsLastWeek")}</span>
      </div>
    </div>
  );
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statConfigs.map((config, i) => (
        <StatCard key={config.key} config={config} index={i} />
      ))}
    </div>
  );
}
