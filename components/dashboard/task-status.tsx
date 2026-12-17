"use client";

import * as React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { usePreferences } from "@/lib/i18n";
import { taskStatusData } from "@/lib/data";

export function TaskStatusDonut() {
  const { t, formatNumber } = usePreferences();

  const data = React.useMemo(
    () => taskStatusData.map((d) => ({ ...d, label: t(d.name) })),
    [t]
  );

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="glass-card flex h-full flex-col p-6">
      <div>
        <h3 className="text-base font-semibold text-text-primary">{t("charts.taskStatus")}</h3>
        <p className="mt-1 text-sm text-text-secondary">{t("charts.taskStatusSub")}</p>
      </div>

      <div className="relative mx-auto mt-4 h-[210px] w-full max-w-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius="68%"
              outerRadius="94%"
              paddingAngle={4}
              cornerRadius={10}
              stroke="none"
              animationDuration={1100}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-text-primary tabular-nums">
            {formatNumber(total)}
          </span>
          <span className="mt-0.5 text-xs font-medium text-text-secondary">
            {t("charts.tasksLabel")}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="truncate text-xs font-medium text-text-secondary">
              {entry.label}
            </span>
            <span className="ms-auto text-xs font-bold text-text-primary tabular-nums">
              {Math.round((entry.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
