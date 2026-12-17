"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";
import { Sparkles, Timer, Gauge, Target, TrendingUp } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useCountUp } from "@/lib/hooks";
import { PageHeader } from "@/components/shared/page-header";
import {
  monthlyPerformance,
  projectDistribution,
  teamPerformance,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProgressBar } from "@/components/shared/badges";

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number | string; color?: string; dataKey?: string }>;
  label?: string;
}

function GlassTooltip({ active, payload, label }: TooltipProps) {
  const { t, formatNumber } = usePreferences();
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-2xl px-4 py-3 shadow-float">
      <p className="mb-1.5 text-xs font-semibold text-text-primary">{label}</p>
      <div className="space-y-1">
        {payload.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs">
            <span className="size-2 rounded-full" style={{ background: item.color }} />
            <span className="text-text-secondary">{item.name}</span>
            <span className="ms-auto font-bold text-text-primary">
              {formatNumber(Number(item.value))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  suffix,
  trend,
  gradient,
  index,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix?: string;
  trend: string;
  gradient: string;
  index: number;
}) {
  const { formatNumber } = usePreferences();
  const animated = useCountUp(value, 900 + index * 120);
  return (
    <div
      className={cn("glass-card glass-hover p-5 animate-slide-up", `stagger-${index + 1}`)}
    >
      <div className="flex items-center gap-3.5">
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
            gradient
          )}
        >
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-text-secondary">{label}</p>
          <p className="mt-1 text-2xl font-bold text-text-primary tabular-nums">
            {formatNumber(animated)}
            {suffix && <span className="ms-1 text-sm font-semibold text-text-secondary">{suffix}</span>}
          </p>
        </div>
      </div>
      <div className="mt-3.5 flex items-center gap-1.5 text-xs font-semibold text-[#3ECF8E] dark:text-[#5FE3AE]">
        <TrendingUp className="size-3.5" />
        {trend}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const { t, formatNumber, locale } = usePreferences();

  const monthlyData = React.useMemo(
    () =>
      monthlyPerformance.map((m) => ({
        ...m,
        monthLabel: new Intl.DateTimeFormat(locale, { month: "short" }).format(
          new Date(2024, ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(m.month), 1)
        ),
      })),
    [locale]
  );

  return (
    <div>
      <PageHeader title={t("analytics.title")} subtitle={t("analytics.subtitle")} />

      {/* Metric tiles */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Sparkles}
          label={t("analytics.productivityScore")}
          value={92}
          suffix="%"
          trend="+6.4%"
          gradient="from-[#7866FF] to-[#5B9CFF]"
          index={0}
        />
        <MetricCard
          icon={Timer}
          label={t("analytics.focusHours")}
          value={128}
          suffix={t("analytics.hours")}
          trend="+12.1%"
          gradient="from-[#54D6E8] to-[#5B9CFF]"
          index={1}
        />
        <MetricCard
          icon={Gauge}
          label={t("analytics.avgCompletion")}
          value={87}
          suffix="%"
          trend="+3.8%"
          gradient="from-[#3ECF8E] to-[#54D6E8]"
          index={2}
        />
        <MetricCard
          icon={Target}
          label={t("analytics.onTimeRate")}
          value={94}
          suffix="%"
          trend="+5.2%"
          gradient="from-[#A99AFF] to-[#7866FF]"
          index={3}
        />
      </div>

      {/* Performance trend */}
      <div className="mt-5 glass-card p-6 animate-slide-up stagger-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              {t("analytics.performanceTrend")}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{t("analytics.performanceSub")}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
              <span className="size-2.5 rounded-full bg-[#7866FF]" />
              {t("analytics.completedPerMonth")}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
              <span className="size-2.5 rounded-full bg-[#54D6E8]" />
              {t("analytics.createdPerMonth")}
            </div>
          </div>
        </div>

        <div className="mt-6 h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
              <defs>
                <linearGradient id="perfCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7866FF" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#7866FF" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="perfCreated" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#54D6E8" stopOpacity={0.26} />
                  <stop offset="95%" stopColor="#54D6E8" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="6 6" strokeOpacity={0.12} vertical={false} stroke="rgb(var(--text-secondary))" />
              <XAxis
                dataKey="monthLabel"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "rgb(var(--text-secondary))", fontSize: 12, fontWeight: 500 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "rgb(var(--text-secondary))", fontSize: 12 }}
                width={44}
              />
              <Tooltip content={<GlassTooltip />} cursor={{ strokeOpacity: 0.2 }} />
              <Area
                type="monotone"
                dataKey="created"
                name={t("analytics.createdPerMonth")}
                stroke="#54D6E8"
                strokeWidth={2.5}
                fill="url(#perfCreated)"
                animationDuration={1300}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
              />
              <Area
                type="monotone"
                dataKey="completed"
                name={t("analytics.completedPerMonth")}
                stroke="#7866FF"
                strokeWidth={2.5}
                fill="url(#perfCompleted)"
                animationDuration={1300}
                animationBegin={250}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Project distribution */}
        <div className="glass-card p-6 animate-slide-up stagger-3">
          <h3 className="text-base font-semibold text-text-primary">
            {t("analytics.projectDistribution")}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">{t("analytics.projectSub")}</p>

          <div className="mt-6 space-y-5">
            {projectDistribution.map((project, i) => (
              <div key={project.name} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: project.color }}
                    />
                    <span className="text-sm font-medium text-text-primary">{project.name}</span>
                  </div>
                  <span className="text-sm font-bold text-text-primary tabular-nums">
                    {formatNumber(project.value)}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-text-secondary/12">
                  <div
                    className="h-full rounded-full transition-[width] duration-700 ease-out"
                    style={{
                      width: `${project.value * 2.6}%`,
                      background: `linear-gradient(90deg, ${project.color}, ${project.color}99)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team performance */}
        <div className="glass-card p-6 animate-slide-up stagger-4">
          <h3 className="text-base font-semibold text-text-primary">
            {t("analytics.teamPerformance")}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">{t("analytics.teamSub")}</p>

          <div className="mt-6 space-y-4">
            {teamPerformance.map((member, i) => {
              const rate = Math.round((member.completed / member.total) * 100);
              return (
                <div
                  key={member.name}
                  className="glass-subtle flex items-center gap-3.5 rounded-2xl p-3.5 transition-glass hover:border-primary/25 animate-fade-in"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  <div
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-md",
                      member.gradient
                    )}
                  >
                    {member.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-text-primary">
                        {member.name}
                      </p>
                      <span className="text-xs font-bold text-primary tabular-nums">{rate}%</span>
                    </div>
                    <ProgressBar
                      value={rate}
                      color={cn("bg-gradient-to-br", member.gradient)}
                      className="mt-2"
                    />
                    <p className="mt-1.5 text-[11px] text-text-secondary">
                      {formatNumber(member.completed)} / {formatNumber(member.total)}{" "}
                      {t("charts.tasksLabel")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
