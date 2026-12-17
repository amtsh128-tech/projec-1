"use client";

import * as React from "react";
import { Plus, Sparkles, CalendarDays, TrendingUp } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { NewTaskDialog } from "@/components/shared/new-task-dialog";

export function DashboardHeader() {
  const { t, formatDate, lang } = usePreferences();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const hour = mounted ? new Date().getHours() : 12;
  const greetingKey =
    hour < 12
      ? "dashboard.greeting.morning"
      : hour < 18
        ? "dashboard.greeting.afternoon"
        : "dashboard.greeting.evening";

  return (
    <div className="glass-card relative mb-6 overflow-hidden p-6 animate-slide-up sm:p-8">
      {/* Ambient accents */}
      <div
        className="pointer-events-none absolute -end-16 -top-20 size-72 rounded-full bg-gradient-to-br from-[#7866FF]/25 to-[#54D6E8]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 start-1/4 size-56 rounded-full bg-gradient-to-tr from-[#5B9CFF]/16 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-[2rem]">
              {t(greetingKey)}, Alex 👋
            </h1>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
              <CalendarDays className="size-4 text-primary/80" />
              {mounted
                ? formatDate(new Date(), { weekday: "long", month: "long", day: "numeric" })
                : ""}
            </span>
            <span className="hidden size-1 rounded-full bg-text-secondary/40 sm:block" />
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary">
              <TrendingUp className="size-4 text-[#3ECF8E]" />
              {t("dashboard.summaryShort")}
            </span>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary">
            {t("dashboard.summary")}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <NewTaskDialog
            trigger={
              <Button size="lg" className="group">
                <Plus className="transition-transform duration-300 group-hover:rotate-90" />
                {t("common.createTask")}
              </Button>
            }
          />
          <div className="glass-subtle inline-flex items-center gap-2 rounded-xl px-3.5 py-2">
            <Sparkles className="size-4 text-primary" />
            <span className="text-xs font-medium text-text-secondary">
              {t("dashboard.weeklyReport")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
