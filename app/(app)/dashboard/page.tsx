"use client";

import * as React from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { WeeklyActivityChart } from "@/components/dashboard/weekly-activity";
import { TaskStatusDonut } from "@/components/dashboard/task-status";
import { UpcomingTasks } from "@/components/dashboard/upcoming-tasks";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function DashboardPage() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <DashboardHeader />
      <StatsCards />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WeeklyActivityChart />
        </div>
        <TaskStatusDonut />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <UpcomingTasks />
        </div>
        <ActivityFeed />
      </div>
    </div>
  );
}
