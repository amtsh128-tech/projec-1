/**
 * Shared domain types for TaskFlow.
 * These mirror the Prisma schema that lands in Phase 3 (Database & Backend).
 */

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "COMPLETED";

export type DateRange = "week" | "month" | "all";

export type ActivityType =
  | "created"
  | "completed"
  | "updated"
  | "commented"
  | "assigned";

export interface StatCardData {
  /** Stable key, also used as React key. */
  key: string;
  label: string;
  value: number;
  /** Percentage change versus the previous period. */
  change: number;
  trend: "up" | "down" | "flat";
  /**
   * Whether the current change is good news for the user.
   * e.g. fewer overdue tasks is positive even though the number went down.
   */
  sentiment: "positive" | "negative" | "neutral";
  /** Short supporting line, e.g. "vs. last week". */
  hint: string;
}

export interface ActivityPoint {
  day: string;
  completed: number;
  created: number;
}

export interface StatusSlice {
  status: TaskStatus;
  count: number;
}

export interface PrioritySlice {
  priority: TaskPriority;
  count: number;
}

export interface UpcomingDeadline {
  id: string;
  title: string;
  dueAt: string; // ISO-8601
  priority: TaskPriority;
  status: TaskStatus;
}

export interface RecentActivity {
  id: string;
  type: ActivityType;
  description: string;
  at: string; // ISO-8601
}

export interface ProductivitySummary {
  /** Completion rate for the selected period, 0–100. */
  percent: number;
  completed: number;
  total: number;
  change: number;
}

export interface DashboardStats {
  range: DateRange;
  stats: StatCardData[];
  productivity: ProductivitySummary;
  activity: ActivityPoint[];
  statusDistribution: StatusSlice[];
  priorityDistribution: PrioritySlice[];
  upcomingDeadlines: UpcomingDeadline[];
  recentActivities: RecentActivity[];
}
