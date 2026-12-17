"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/task-meta";
import { cn } from "@/lib/utils";
import type { StatusSlice } from "@/types";

interface TooltipEntry {
  name?: string;
  value?: number | string;
  payload?: { status?: keyof typeof STATUS_LABELS };
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
}) {
  const entry = payload?.[0];
  if (!active || !entry) return null;

  const status = entry.payload?.status;
  const color = status ? STATUS_COLORS[status] : undefined;

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-popover-foreground shadow-md">
      <div className="flex items-center gap-2 text-xs">
        {color && (
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden
          />
        )}
        <span className="text-muted-foreground">
          {status ? STATUS_LABELS[status] : "Unknown"}
        </span>
        <span className="ml-auto font-semibold tabular-nums">{entry.value}</span>
      </div>
    </div>
  );
}

/** Donut chart of task status distribution + custom legend. */
export function TaskStatusChart({ data }: { data: StatusSlice[] }) {
  const total = data.reduce((sum, slice) => sum + slice.count, 0);

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Task Status</CardTitle>
        <CardDescription>Distribution across workflow stages</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pb-6">
        <div className="relative mx-auto h-[170px] w-full max-w-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<ChartTooltip />} />
              <Pie
                data={data}
                dataKey="count"
                nameKey="status"
                innerRadius="64%"
                outerRadius="92%"
                paddingAngle={3}
                cornerRadius={6}
                stroke="none"
              >
                {data.map((slice) => (
                  <Cell
                    key={slice.status}
                    fill={STATUS_COLORS[slice.status]}
                    className="transition-opacity hover:opacity-80"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold tabular-nums">{total}</span>
            <span className="text-[11px] text-muted-foreground">total tasks</span>
          </div>
        </div>

        <ul className="space-y-2">
          {data.map((slice) => {
            const percent = total > 0 ? Math.round((slice.count / total) * 100) : 0;
            return (
              <li key={slice.status} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: STATUS_COLORS[slice.status] }}
                  aria-hidden
                />
                <span className="text-muted-foreground">
                  {STATUS_LABELS[slice.status]}
                </span>
                <span className="ml-auto font-medium tabular-nums">
                  {slice.count}
                  <span
                    className={cn(
                      "ml-1.5 text-xs font-normal text-muted-foreground tabular-nums"
                    )}
                  >
                    {percent}%
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
