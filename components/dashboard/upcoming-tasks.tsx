"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  CalendarClock,
  ArrowRight,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { tasks as allTasks } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";
import { PriorityBadge, StatusBadge } from "@/components/shared/badges";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function UpcomingTasks() {
  const { t, formatShortDate, formatNumber } = usePreferences();
  const { toast } = useToast();
  const router = useRouter();

  const rows = React.useMemo(
    () =>
      [...allTasks]
        .filter((task) => task.status !== "completed")
        .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
        .slice(0, 6),
    []
  );

  const isOverdue = (d: Date) => d.getTime() < new Date().setHours(0, 0, 0, 0);

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 p-6 pb-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            {t("tasks.upcomingTasks")}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">{t("tasks.upcomingSub")}</p>
        </div>
        <button
          onClick={() => router.push("/tasks")}
          className="group flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
        >
          {t("common.viewAll")}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </button>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full text-start">
          <thead>
            <tr className="border-y border-glass-line bg-white/20 dark:bg-white/[0.03]">
              <th className="px-6 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.title")}
              </th>
              <th className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.project")}
              </th>
              <th className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.dueDate")}
              </th>
              <th className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.priority")}
              </th>
              <th className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.status")}
              </th>
              <th className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wider text-text-secondary/80">
                {t("tasks.assignee")}
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((task, i) => (
              <tr
                key={task.id}
                className={cn(
                  "border-b border-glass-line transition-colors hover:bg-white/30 dark:hover:bg-white/[0.04]",
                  i === rows.length - 1 && "border-b-0",
                  "animate-fade-in"
                )}
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
              >
                <td className="max-w-[260px] px-6 py-4">
                  <p className="truncate text-sm font-semibold text-text-primary">{task.title}</p>
                  {task.description && (
                    <p className="mt-0.5 truncate text-xs text-text-secondary">
                      {task.description}
                    </p>
                  )}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
                    <span className="size-1.5 rounded-full bg-primary/70" />
                    {task.project}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-sm tabular-nums",
                      isOverdue(task.dueDate)
                        ? "font-semibold text-danger"
                        : "text-text-secondary"
                    )}
                  >
                    <CalendarClock className="size-3.5 opacity-70" />
                    {formatShortDate(task.dueDate)}
                    {isOverdue(task.dueDate) && (
                      <span className="rounded-full bg-danger/12 px-1.5 py-0.5 text-[10px] font-bold">
                        {t("tasks.overdue")}
                      </span>
                    )}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={task.status} />
                </td>
                <td className="px-4 py-4">
                  <Avatar
                    initials={task.assignee.initials}
                    gradient={task.assignee.gradient}
                    size="sm"
                    title={task.assignee.name}
                  />
                </td>
                <td className="px-4 py-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        className="rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-white/60 hover:text-text-primary dark:hover:bg-white/10"
                        aria-label={t("common.moreActions")}
                      >
                        <MoreHorizontal className="size-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye />
                        {t("common.viewAll")}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Pencil />
                        {t("common.edit")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => toast(t("tasks.completeSuccess"), "success")}
                      >
                        <CheckCircle2 />
                        {t("status.completed")}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-danger focus:bg-danger/10 focus:text-danger">
                        <Trash2 />
                        {t("common.delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile / tablet cards */}
      <div className="space-y-3 px-4 pb-5 lg:hidden">
        {rows.map((task) => (
          <div
            key={task.id}
            className="glass-subtle rounded-2xl p-4 transition-colors hover:border-primary/25"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-text-primary">{task.title}</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="rounded-lg p-1 text-text-secondary hover:bg-white/60 dark:hover:bg-white/10"
                    aria-label={t("common.moreActions")}
                  >
                    <MoreHorizontal className="size-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Pencil />
                    {t("common.edit")}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-danger focus:bg-danger/10 focus:text-danger">
                    <Trash2 />
                    {t("common.delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <p className="mt-1 text-xs text-text-secondary">{task.project}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <PriorityBadge priority={task.priority} />
              <StatusBadge status={task.status} />
              <span
                className={cn(
                  "ms-auto text-xs tabular-nums",
                  isOverdue(task.dueDate) ? "font-semibold text-danger" : "text-text-secondary"
                )}
              >
                {formatShortDate(task.dueDate)}
              </span>
              <Avatar
                initials={task.assignee.initials}
                gradient={task.assignee.gradient}
                size="xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
