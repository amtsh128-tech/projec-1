import type { PrioritySlice, StatusSlice, TaskPriority, TaskStatus } from "@/types";

/**
 * Chart & status color tokens.
 *
 * Recharts needs concrete color strings (SVG presentation attributes cannot
 * reliably resolve `var()`), so these hexes mirror the CSS custom properties
 * defined in globals.css. Keep the two in sync.
 */
export const CHART = {
  primary: "#7C5CFC",
  info: "#3B82F6",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  muted: "#9797AD",
} as const;

export const STATUS_COLORS: Record<TaskStatus, string> = {
  TODO: CHART.info,
  IN_PROGRESS: CHART.primary,
  REVIEW: CHART.warning,
  COMPLETED: CHART.success,
};

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  LOW: CHART.info,
  MEDIUM: CHART.primary,
  HIGH: CHART.warning,
  URGENT: CHART.danger,
};

export const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: "Todo",
  IN_PROGRESS: "In Progress",
  REVIEW: "Review",
  COMPLETED: "Completed",
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

export function priorityBadgeVariant(
  priority: TaskPriority
): "info" | "warning" | "danger" | "secondary" {
  switch (priority) {
    case "URGENT":
      return "danger";
    case "HIGH":
      return "warning";
    case "MEDIUM":
      return "info";
    default:
      return "secondary";
  }
}

export function statusBadgeVariant(
  status: TaskStatus
): "info" | "warning" | "success" | "secondary" {
  switch (status) {
    case "TODO":
      return "info";
    case "IN_PROGRESS":
      return "secondary";
    case "REVIEW":
      return "warning";
    default:
      return "success";
  }
}

export function statusSliceLabel(slice: StatusSlice): string {
  return STATUS_LABELS[slice.status];
}

export function prioritySliceLabel(slice: PrioritySlice): string {
  return PRIORITY_LABELS[slice.priority];
}
