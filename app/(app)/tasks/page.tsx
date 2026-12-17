"use client";

import * as React from "react";
import {
  Search,
  Plus,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid,
  CalendarClock,
  MessageSquare,
  Paperclip,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { PageHeader } from "@/components/shared/page-header";
import { NewTaskDialog } from "@/components/shared/new-task-dialog";
import { PriorityBadge, StatusBadge, ProgressBar } from "@/components/shared/badges";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { tasks as allTasks, projects, type Task } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type FilterKey = "all" | "today" | "week" | "overdue" | "completed";
type SortKey = "due" | "priority" | "name";

const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };

export default function TasksPage() {
  const { t, formatShortDate, formatNumber } = usePreferences();
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<FilterKey>("all");
  const [sort, setSort] = React.useState<SortKey>("due");
  const [view, setView] = React.useState<"list" | "grid">("list");

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: t("tasksPage.filterAll") },
    { key: "today", label: t("tasksPage.filterToday") },
    { key: "week", label: t("tasksPage.filterWeek") },
    { key: "overdue", label: t("tasksPage.filterOverdue") },
    { key: "completed", label: t("tasksPage.filterCompleted") },
  ];

  const filtered = React.useMemo(() => {
    const now = new Date();
    const startToday = new Date(now).setHours(0, 0, 0, 0);
    const endWeek = new Date(now).setDate(now.getDate() + 7);

    let list = allTasks.filter((task) => {
      const q = query.trim().toLowerCase();
      if (q && !`${task.title} ${task.project}`.toLowerCase().includes(q)) return false;

      switch (filter) {
        case "today":
          return (
            task.dueDate.getTime() >= startToday &&
            task.dueDate.getTime() < startToday + 86400000 &&
            task.status !== "completed"
          );
        case "week":
          return (
            task.dueDate.getTime() < endWeek &&
            task.dueDate.getTime() > startToday - 86400000 &&
            task.status !== "completed"
          );
        case "overdue":
          return task.dueDate.getTime() < startToday && task.status !== "completed";
        case "completed":
          return task.status === "completed";
        default:
          return true;
      }
    });

    list = [...list].sort((a, b) => {
      if (sort === "priority") return priorityOrder[a.priority] - priorityOrder[b.priority];
      if (sort === "name") return a.title.localeCompare(b.title);
      return a.dueDate.getTime() - b.dueDate.getTime();
    });

    return list;
  }, [query, filter, sort]);

  const completionPct = Math.round(
    (allTasks.filter((x) => x.status === "completed").length / allTasks.length) * 100
  );

  return (
    <div>
      <PageHeader
        title={t("tasksPage.title")}
        subtitle={t("tasksPage.subtitle")}
        actions={
          <>
            <NewTaskDialog
              trigger={
                <Button>
                  <Plus />
                  {t("tasks.newTask")}
                </Button>
              }
            />
          </>
        }
      />

      {/* Toolbar */}
      <div className="glass-card mb-5 flex flex-wrap items-center gap-3 p-4 animate-slide-up stagger-1">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("tasksPage.searchPlaceholder")}
            className="glass-input h-10 w-full rounded-xl ps-10 pe-4 text-sm text-text-primary placeholder:text-text-secondary/70"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-xs font-semibold transition-glass",
                filter === f.key
                  ? "bg-gradient-primary text-white shadow-glow-primary"
                  : "text-text-secondary hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1.5">
                <SlidersHorizontal className="size-3.5" />
                {t("tasksPage.sortBy")}:{" "}
                {sort === "due"
                  ? t("tasksPage.sortDue")
                  : sort === "priority"
                    ? t("tasksPage.sortPriority")
                    : t("tasksPage.sortName")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSort("due")}>
                {t("tasksPage.sortDue")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort("priority")}>
                {t("tasksPage.sortPriority")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort("name")}>
                {t("tasksPage.sortName")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={() => setView(view === "list" ? "grid" : "list")}
            className="flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-white/50 hover:text-primary dark:hover:bg-white/10"
            aria-label="Toggle view"
          >
            {view === "list" ? <LayoutGrid className="size-4" /> : <LayoutList className="size-4" />}
          </button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="mb-5 flex flex-wrap items-center gap-4 px-1">
        <p className="text-sm text-text-secondary">
          {t("tasksPage.showing")}{" "}
          <span className="font-bold text-text-primary">{formatNumber(filtered.length)}</span>{" "}
          {t("tasksPage.tasks")}
        </p>
        <div className="flex min-w-[180px] flex-1 items-center gap-3">
          <span className="text-xs font-semibold text-text-secondary">{t("tasksPage.progress")}</span>
          <ProgressBar value={completionPct} className="max-w-[220px]" />
          <span className="text-xs font-bold text-primary tabular-nums">{completionPct}%</span>
        </div>
      </div>

      {/* Task list / grid */}
      {filtered.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center gap-3 py-16 text-center animate-fade-in">
          <div className="flex size-16 items-center justify-center rounded-3xl bg-primary/10">
            <Search className="size-7 text-primary" />
          </div>
          <p className="text-base font-semibold text-text-primary">{t("tasks.empty")}</p>
        </div>
      ) : (
        <div
          className={cn(
            view === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
              : "space-y-3"
          )}
        >
          {filtered.map((task, i) => (
            <TaskCard
              key={task.id}
              task={task}
              view={view}
              index={i}
              formatShortDate={formatShortDate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TaskCard({
  task,
  view,
  index,
  formatShortDate,
}: {
  task: Task;
  view: "list" | "grid";
  index: number;
  formatShortDate: (d: Date) => string;
}) {
  const { t } = usePreferences();
  const isOverdue = task.dueDate.getTime() < new Date().setHours(0, 0, 0, 0) && task.status !== "completed";

  return (
    <div
      className={cn(
        "glass-card glass-hover group p-5 animate-slide-up",
        view === "list" && "flex flex-wrap items-center gap-4"
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 55}ms`, animationFillMode: "both" }}
    >
      <div className={cn("min-w-0", view === "list" ? "flex-1" : "")}>
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "mt-1 size-2 shrink-0 rounded-full glow-dot",
              task.status === "completed"
                ? "bg-[#3ECF8E]"
                : isOverdue
                  ? "bg-[#FF6B81]"
                  : "bg-primary"
            )}
          />
          <div className="min-w-0">
            <p
              className={cn(
                "truncate text-sm font-semibold text-text-primary",
                task.status === "completed" && "line-through opacity-60"
              )}
            >
              {task.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-text-secondary">
              {task.project} · {t("tasks.dueDate")}: {formatShortDate(task.dueDate)}
              {isOverdue && (
                <span className="ms-1.5 font-bold text-danger">({t("tasks.overdue")})</span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className={cn("flex flex-wrap items-center gap-2", view === "list" ? "" : "mt-4")}>
        <PriorityBadge priority={task.priority} />
        <StatusBadge status={task.status} />
        <span className="text-xs font-semibold text-text-secondary tabular-nums">
          {task.progress}%
        </span>
      </div>

      <div className={cn("flex items-center gap-3", view === "list" ? "ms-auto" : "mt-4 justify-between")}>
        <AvatarGroup people={[{ ...task.assignee, name: task.assignee.name }]} size="sm" max={1} />
        <div className="flex items-center gap-2.5 text-text-secondary/80">
          <span className="inline-flex items-center gap-1 text-[11px]">
            <MessageSquare className="size-3.5" /> {Math.floor(Math.random() * 6) + 1}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px]">
            <Paperclip className="size-3.5" /> {Math.floor(Math.random() * 3)}
          </span>
        </div>
      </div>

      {view === "grid" && (
        <div className="mt-4">
          <ProgressBar
            value={task.progress}
            color={
              task.status === "completed"
                ? "bg-gradient-mint"
                : isOverdue
                  ? "bg-gradient-to-r from-[#FF6B81] to-[#FF8A9B]"
                  : "bg-gradient-primary"
            }
          />
        </div>
      )}
    </div>
  );
}
