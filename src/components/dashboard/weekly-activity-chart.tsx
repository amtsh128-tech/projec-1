"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CHART } from "@/lib/task-meta";
import { useChartTokens } from "@/hooks/use-chart-tokens";
import type { ActivityPoint } from "@/types";

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-popover-foreground shadow-md">
      <p className="mb-1 text-xs font-semibold">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 text-xs">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: entry.color }}
              aria-hidden
            />
            <span className="text-muted-foreground">{entry.name}</span>
            <span className="ml-auto font-semibold tabular-nums">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Weekly (or monthly / all-time) created vs. completed task activity. */
export function WeeklyActivityChart({ data }: { data: ActivityPoint[] }) {
  const tokens = useChartTokens();

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1.5">
          <CardTitle className="text-base">Weekly Activity</CardTitle>
          <CardDescription>Tasks created vs. completed</CardDescription>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-sm"
              style={{ backgroundColor: CHART.primary }}
              aria-hidden
            />
            Completed
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-sm opacity-60"
              style={{ backgroundColor: CHART.info }}
              aria-hidden
            />
            Created
          </span>
        </div>
      </CardHeader>
      <CardContent className="pb-5">
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -18 }}>
              <CartesianGrid
                vertical={false}
                stroke={tokens.grid}
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: tokens.mutedForeground }}
                dy={6}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: tokens.mutedForeground }}
                width={44}
              />
              <Tooltip
                cursor={{ fill: "rgba(148, 148, 173, 0.08)" }}
                content={<ChartTooltip />}
              />
              <Bar
                dataKey="completed"
                name="Completed"
                fill={CHART.primary}
                radius={[5, 5, 0, 0]}
                maxBarSize={26}
              />
              <Bar
                dataKey="created"
                name="Created"
                fill={CHART.info}
                fillOpacity={0.6}
                radius={[5, 5, 0, 0]}
                maxBarSize={26}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
