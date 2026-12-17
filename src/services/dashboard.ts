import type {
  ActivityPoint,
  DashboardStats,
  DateRange,
  PrioritySlice,
  RecentActivity,
  StatCardData,
  StatusSlice,
  UpcomingDeadline,
} from "@/types";

/**
 * Dashboard statistics service.
 *
 * PHASE 1 NOTE: the backend (PostgreSQL + Prisma) ships in Phase 3. Until
 * then this module returns a deterministic sample dataset so the dashboard
 * renders real, structured data through a single seam. Replacing the body
 * of `getDashboardStats` with Prisma queries keeps every consumer unchanged.
 *
 * // TODO(phase-3): swap sample data for Prisma queries scoped to the
 * // authenticated user (see prisma/schema.prisma, Task model).
 */

const hoursAgo = (h: number) => new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
const daysAhead = (d: number, hour = 17) => {
  const date = new Date();
  date.setDate(date.getDate() + d);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const WEEK_ACTIVITY: ActivityPoint[] = [
  { day: "Mon", completed: 6, created: 9 },
  { day: "Tue", completed: 8, created: 7 },
  { day: "Wed", completed: 5, created: 8 },
  { day: "Thu", completed: 9, created: 6 },
  { day: "Fri", completed: 11, created: 10 },
  { day: "Sat", completed: 4, created: 3 },
  { day: "Sun", completed: 7, created: 5 },
];

const MONTH_ACTIVITY: ActivityPoint[] = [
  { day: "Week 1", completed: 34, created: 41 },
  { day: "Week 2", completed: 42, created: 38 },
  { day: "Week 3", completed: 37, created: 44 },
  { day: "Week 4", completed: 48, created: 39 },
];

const ALL_ACTIVITY: ActivityPoint[] = [
  { day: "Jul", completed: 96, created: 120 },
  { day: "Aug", completed: 118, created: 109 },
  { day: "Sep", completed: 132, created: 127 },
  { day: "Oct", completed: 141, created: 133 },
  { day: "Nov", completed: 129, created: 145 },
  { day: "Dec", completed: 163, created: 151 },
];

const STATUS_DISTRIBUTION: StatusSlice[] = [
  { status: "TODO", count: 34 },
  { status: "IN_PROGRESS", count: 18 },
  { status: "REVIEW", count: 9 },
  { status: "COMPLETED", count: 71 },
];

const PRIORITY_DISTRIBUTION: PrioritySlice[] = [
  { priority: "URGENT", count: 8 },
  { priority: "HIGH", count: 21 },
  { priority: "MEDIUM", count: 37 },
  { priority: "LOW", count: 26 },
];

const UPCOMING_DEADLINES: UpcomingDeadline[] = [
  {
    id: "t-1",
    title: "Ship auth flow for the dashboard",
    dueAt: daysAhead(0, 18),
    priority: "URGENT",
    status: "IN_PROGRESS",
  },
  {
    id: "t-2",
    title: "Review Q4 product roadmap",
    dueAt: daysAhead(1, 10),
    priority: "HIGH",
    status: "REVIEW",
  },
  {
    id: "t-3",
    title: "Prepare user research synthesis",
    dueAt: daysAhead(2, 14),
    priority: "MEDIUM",
    status: "TODO",
  },
  {
    id: "t-4",
    title: "Update onboarding email copy",
    dueAt: daysAhead(4, 12),
    priority: "LOW",
    status: "TODO",
  },
  {
    id: "t-5",
    title: "Fix mobile nav animation jank",
    dueAt: daysAhead(5, 16),
    priority: "MEDIUM",
    status: "IN_PROGRESS",
  },
];

const RECENT_ACTIVITIES: RecentActivity[] = [
  {
    id: "a-1",
    type: "completed",
    description: "Completed “Set up CI pipeline”",
    at: hoursAgo(1),
  },
  {
    id: "a-2",
    type: "created",
    description: "Created “Design empty states” in Design",
    at: hoursAgo(3),
  },
  {
    id: "a-3",
    type: "updated",
    description: "Moved “API rate limiting” to Review",
    at: hoursAgo(6),
  },
  {
    id: "a-4",
    type: "commented",
    description: "Commented on “Sprint 24 planning”",
    at: hoursAgo(22),
  },
  {
    id: "a-5",
    type: "created",
    description: "Created “Polish analytics charts”",
    at: hoursAgo(27),
  },
];

function statsFor(range: DateRange): StatCardData[] {
  const table: Record<DateRange, StatCardData[]> = {
    week: [
      { key: "total", label: "Total Tasks", value: 132, change: 8.2, trend: "up", sentiment: "neutral", hint: "vs. last week" },
      { key: "completed", label: "Completed", value: 71, change: 12.5, trend: "up", sentiment: "positive", hint: "vs. last week" },
      { key: "in-progress", label: "In Progress", value: 18, change: 5.9, trend: "up", sentiment: "neutral", hint: "vs. last week" },
      { key: "overdue", label: "Overdue", value: 6, change: -14.3, trend: "down", sentiment: "positive", hint: "vs. last week" },
    ],
    month: [
      { key: "total", label: "Total Tasks", value: 512, change: 6.1, trend: "up", sentiment: "neutral", hint: "vs. last month" },
      { key: "completed", label: "Completed", value: 289, change: 9.8, trend: "up", sentiment: "positive", hint: "vs. last month" },
      { key: "in-progress", label: "In Progress", value: 47, change: -3.2, trend: "down", sentiment: "neutral", hint: "vs. last month" },
      { key: "overdue", label: "Overdue", value: 19, change: -8.7, trend: "down", sentiment: "positive", hint: "vs. last month" },
    ],
    all: [
      { key: "total", label: "Total Tasks", value: 3148, change: 14.7, trend: "up", sentiment: "neutral", hint: "all time" },
      { key: "completed", label: "Completed", value: 1964, change: 16.2, trend: "up", sentiment: "positive", hint: "all time" },
      { key: "in-progress", label: "In Progress", value: 126, change: 2.4, trend: "up", sentiment: "neutral", hint: "all time" },
      { key: "overdue", label: "Overdue", value: 58, change: -6.5, trend: "down", sentiment: "positive", hint: "all time" },
    ],
  };
  return table[range];
}

const PRODUCTIVITY: Record<DateRange, DashboardStats["productivity"]> = {
  week: { percent: 74, completed: 71, total: 96, change: 5.4 },
  month: { percent: 69, completed: 289, total: 419, change: 3.1 },
  all: { percent: 72, completed: 1964, total: 2728, change: 1.8 },
};

function activityFor(range: DateRange): ActivityPoint[] {
  switch (range) {
    case "month":
      return MONTH_ACTIVITY;
    case "all":
      return ALL_ACTIVITY;
    default:
      return WEEK_ACTIVITY;
  }
}

/**
 * Resolve dashboard statistics for the given date range.
 * Currently served from an in-memory sample dataset (see note above).
 */
export async function getDashboardStats(range: DateRange = "week"): Promise<DashboardStats> {
  // Simulate a network boundary so loading states are exercised realistically.
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    range,
    stats: statsFor(range),
    productivity: PRODUCTIVITY[range],
    activity: activityFor(range),
    statusDistribution: STATUS_DISTRIBUTION,
    priorityDistribution: PRIORITY_DISTRIBUTION,
    upcomingDeadlines: UPCOMING_DEADLINES,
    recentActivities: RECENT_ACTIVITIES,
  };
}
