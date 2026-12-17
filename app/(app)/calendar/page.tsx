"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CalendarDays,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { PageHeader } from "@/components/shared/page-header";
import { NewTaskDialog } from "@/components/shared/new-task-dialog";
import { Button } from "@/components/ui/button";
import { calendarEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const { t, locale, formatNumber } = usePreferences();
  const today = new Date();
  const [cursor, setCursor] = React.useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const monthLabel = React.useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(cursor),
    [locale, cursor]
  );

  const weekdayLabels = React.useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-07 is a Sunday; generate a Sun→Sat week then rotate to Monday start
    const labels: string[] = [];
    for (let i = 0; i < 7; i++) {
      labels.push(fmt.format(new Date(2024, 0, 7 + i)));
    }
    return [...labels.slice(1), labels[0]]; // Monday-first
  }, [locale]);

  // Build the calendar grid (Monday-first)
  const cells = React.useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();

    const list: { day: number; current: boolean; date: Date }[] = [];
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevDays - i);
      list.push({ day: prevDays - i, current: false, date: d });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      list.push({ day: d, current: true, date: new Date(year, month, d) });
    }
    const remaining = 42 - list.length;
    for (let d = 1; d <= remaining; d++) {
      list.push({ day: d, current: false, date: new Date(year, month + 1, d) });
    }
    return list;
  }, [year, month]);

  const isToday = (date: Date) =>
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const eventsInMonth = Object.entries(calendarEvents).reduce(
    (acc, [, events]) => acc + events.length,
    0
  );

  const upcoming = Object.entries(calendarEvents)
    .map(([day, events]) => ({
      date: new Date(year, month, Number(day)),
      events,
    }))
    .filter((entry) => entry.date >= new Date(today.getFullYear(), today.getMonth(), today.getDate()))
    .slice(0, 5);

  return (
    <div>
      <PageHeader
        title={t("calendar.title")}
        subtitle={t("calendar.subtitle")}
        actions={
          <NewTaskDialog
            trigger={
              <Button>
                <Plus />
                {t("tasks.newTask")}
              </Button>
            }
          />
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        {/* Month grid */}
        <div className="glass-card overflow-hidden p-5 sm:p-6 xl:col-span-3 animate-slide-up">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-text-primary">{monthLabel}</h2>
              <span className="glass-subtle rounded-full px-2.5 py-1 text-[11px] font-semibold text-text-secondary">
                {formatNumber(eventsInMonth)} {t("calendar.eventCount")}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCursor(new Date(today.getFullYear(), today.getMonth(), 1))}
              >
                {t("calendar.today")}
              </Button>
              <button
                onClick={() => setCursor(new Date(year, month - 1, 1))}
                className="flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-white/50 hover:text-primary dark:hover:bg-white/10"
                aria-label={t("calendar.prevMonth")}
              >
                <ChevronLeft className="size-4 rtl:rotate-180" />
              </button>
              <button
                onClick={() => setCursor(new Date(year, month + 1, 1))}
                className="flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-white/50 hover:text-primary dark:hover:bg-white/10"
                aria-label={t("calendar.nextMonth")}
              >
                <ChevronRight className="size-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="mt-5 grid grid-cols-7 gap-1.5">
            {weekdayLabels.map((label) => (
              <div
                key={label}
                className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-text-secondary/80"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((cell, i) => {
              const events = cell.current ? calendarEvents[cell.day] ?? [] : [];
              return (
                <div
                  key={i}
                  className={cn(
                    "group relative min-h-[86px] rounded-2xl border p-2 transition-glass sm:min-h-[104px]",
                    cell.current
                      ? "border-glass-line bg-white/25 hover:border-primary/30 hover:bg-white/45 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
                      : "border-transparent bg-transparent opacity-40",
                    isToday(cell.date) &&
                      "border-primary/45 bg-primary/[0.07] shadow-[0_0_0_1px_rgba(120,102,255,0.25)]"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                        isToday(cell.date)
                          ? "bg-gradient-primary text-white shadow-glow-primary"
                          : "text-text-secondary"
                      )}
                    >
                      {formatNumber(cell.day)}
                    </span>
                    {events.length > 0 && (
                      <span className="size-1.5 rounded-full bg-primary/60 glow-dot" />
                    )}
                  </div>

                  <div className="mt-1.5 space-y-1">
                    {events.slice(0, 2).map((event, j) => (
                      <div
                        key={j}
                        className="truncate rounded-lg px-1.5 py-1 text-[10px] font-semibold text-white shadow-sm transition-transform group-hover:scale-[1.02]"
                        style={{ background: event.color }}
                        title={`${event.time} ${event.title}`}
                      >
                        {event.title}
                      </div>
                    ))}
                    {events.length > 2 && (
                      <p className="px-1 text-[10px] font-semibold text-text-secondary">
                        +{events.length - 2} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming schedule */}
        <div className="glass-card h-fit p-6 animate-slide-up stagger-2">
          <h3 className="text-base font-semibold text-text-primary">{t("calendar.agenda")}</h3>
          <p className="mt-1 text-sm text-text-secondary">{t("dashboard.todayFocus")}</p>

          <div className="mt-5 space-y-3">
            {upcoming.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-glass-line py-10 text-center">
                <CalendarDays className="mx-auto size-8 text-text-secondary/50" />
                <p className="mt-2 text-sm text-text-secondary">{t("calendar.noEvents")}</p>
              </div>
            ) : (
              upcoming.map((entry) =>
                entry.events.map((event, j) => (
                  <div
                    key={`${entry.date.getDate()}-${j}`}
                    className="glass-subtle flex items-start gap-3 rounded-2xl p-3.5 transition-glass hover:border-primary/25"
                  >
                    <div
                      className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                      style={{ background: event.color }}
                    >
                      <Clock className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text-primary">
                        {event.title}
                      </p>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        {new Intl.DateTimeFormat(locale, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        }).format(entry.date)}{" "}
                        · {event.time}
                      </p>
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
