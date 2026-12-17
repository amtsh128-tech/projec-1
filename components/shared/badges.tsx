"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { usePreferences } from "@/lib/i18n";
import type { Priority, TaskStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

const priorityVariant: Record<Priority, "danger" | "warning" | "info" | "neutral"> = {
  urgent: "danger",
  high: "warning",
  medium: "info",
  low: "neutral",
};

const statusVariant: Record<TaskStatus, "success" | "violet" | "warning" | "info" | "danger"> = {
  completed: "success",
  inProgress: "violet",
  review: "warning",
  todo: "info",
  blocked: "danger",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { t } = usePreferences();
  return (
    <Badge variant={priorityVariant[priority]} dot>
      {t(`priority.${priority}`)}
    </Badge>
  );
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  const { t } = usePreferences();
  return (
    <Badge variant={statusVariant[status]} dot>
      {t(`status.${status}`)}
    </Badge>
  );
}

export function ProgressBar({
  value,
  className,
  color = "bg-gradient-primary",
}: {
  value: number;
  className?: string;
  color?: string;
}) {
  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-text-secondary/12",
        className
      )}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-700 ease-out", color)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
