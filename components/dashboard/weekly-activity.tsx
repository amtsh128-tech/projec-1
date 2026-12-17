"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { usePreferences } from "@/lib/i18n";
import { weeklyActivity } from "@/lib/data";

function useLocalizedDays() {
  const { locale } = usePreferences();
  return React.useMemo(() => {
    return weeklyActivity.map((entry, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (weeklyActivity.length - 1 - i));
      const label = new Intl.DateTimeFormat(locale, { weekday: "short" }).format(date);
      return { ...entry, day: label };
    });
  }, [locale]);
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number | string; color?: string }>;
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
            <span
              className="size-2 rounded-full"
              style={{ background: item.color }}
            />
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

export function WeeklyActivityChart() {
  const { t } = usePreferences();
  const data = useLocalizedDays();

  return (
    <div className="glass-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            {t("charts.weeklyActivity")}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">{t("charts.weeklyActivitySub")}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
            <span className="size-2.5 rounded-full bg-[#7866FF]" />
            {t("charts.completed")}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
            <span className="size-2.5 rounded-full bg-[#54D6E8]" />
            {t("charts.created")}
          </div>
        </div>
      </div>

      <div className="mt-6 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="fillCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7866FF" stopOpacity={0.34} />
                <stop offset="95%" stopColor="#7866FF" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fillCreated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#54D6E8" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#54D6E8" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="6 6"
              stroke="rgb(var(--text-secondary))"
              strokeOpacity={0.12}
              vertical={false}
            />
            <XAxis
              dataKey="day"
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
              name={t("charts.created")}
              stroke="#54D6E8"
              strokeWidth={2.5}
              fill="url(#fillCreated)"
              animationDuration={1200}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
            />
            <Area
              type="monotone"
              dataKey="completed"
              name={t("charts.completed")}
              stroke="#7866FF"
              strokeWidth={2.5}
              fill="url(#fillCompleted)"
              animationDuration={1200}
              animationBegin={200}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
