import type { Metadata } from "next";

import { ProductivityCard } from "@/components/dashboard/productivity-card";
import { PriorityDistribution } from "@/components/dashboard/priority-distribution";
import { RangeTabs } from "@/components/dashboard/range-tabs";
import { RecentActivities } from "@/components/dashboard/recent-activities";
import { StatCard } from "@/components/dashboard/stat-card";
import { TaskStatusChart } from "@/components/dashboard/task-status-chart";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { WeeklyActivityChart } from "@/components/dashboard/weekly-activity-chart";
import { getDashboardStats } from "@/services/dashboard";
import type { DateRange } from "@/types";
import { greeting, longDate } from "@/utils/dates";

export const metadata: Metadata = { title: "Dashboard" };

function parseRange(raw: string | undefined): DateRange {
  return raw === "month" || raw === "all" ? raw : "week";
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range: rangeParam } = await searchParams;
  const range = parseRange(rangeParam);
  const stats = await getDashboardStats(range);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {greeting()}, welcome back 👋
          </h1>
          <p className="text-sm text-muted-foreground">{longDate()}</p>
        </div>
        <RangeTabs value={range} />
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.stats.map((stat) => (
          <StatCard key={stat.key} stat={stat} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyActivityChart data={stats.activity} />
        </div>
        <TaskStatusChart data={stats.statusDistribution} />
      </div>

      {/* Widgets row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ProductivityCard productivity={stats.productivity} />
        <PriorityDistribution data={stats.priorityDistribution} />
        <UpcomingDeadlines deadlines={stats.upcomingDeadlines} />
      </div>

      {/* Activity feed */}
      <RecentActivities activities={stats.recentActivities} />
    </div>
  );
}
