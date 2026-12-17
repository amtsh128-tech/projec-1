// TaskFlow mock data — keeps the demo rich and consistent across pages.

export type Priority = "urgent" | "high" | "medium" | "low";
export type TaskStatus = "todo" | "inProgress" | "review" | "completed" | "blocked";

export interface Person {
  id: string;
  name: string;
  initials: string;
  gradient: string;
}

export interface Task {
  id: string;
  title: string;
  project: string;
  dueDate: Date;
  priority: Priority;
  status: TaskStatus;
  assignee: Person;
  progress: number;
  description?: string;
}

export const people: Record<string, Person> = {
  alex: { id: "u1", name: "Alex Morgan", initials: "AM", gradient: "from-[#7866FF] to-[#5B9CFF]" },
  sara: { id: "u2", name: "Sara Lindqvist", initials: "SL", gradient: "from-[#54D6E8] to-[#5B9CFF]" },
  david: { id: "u3", name: "David Chen", initials: "DC", gradient: "from-[#FF8A9B] to-[#A99AFF]" },
  nina: { id: "u4", name: "Nina Petrova", initials: "NP", gradient: "from-[#3ECF8E] to-[#54D6E8]" },
  omar: { id: "u5", name: "Omar Farouk", initials: "OF", gradient: "from-[#FFB259] to-[#FF8A9B]" },
  emma: { id: "u6", name: "Emma Wilson", initials: "EW", gradient: "from-[#A99AFF] to-[#7866FF]" },
};

function daysFromNow(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(12, 0, 0, 0);
  return d;
}

export const projects = [
  { id: "p1", name: "Website Redesign", color: "#7866FF", progress: 72 },
  { id: "p2", name: "Mobile App", color: "#5B9CFF", progress: 48 },
  { id: "p3", name: "Design System", color: "#54D6E8", progress: 86 },
  { id: "p4", name: "Marketing Site", color: "#FF8A9B", progress: 34 },
  { id: "p5", name: "Data Platform", color: "#3ECF8E", progress: 61 },
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Finalize onboarding illustrations",
    project: "Website Redesign",
    dueDate: daysFromNow(0),
    priority: "high",
    status: "inProgress",
    assignee: people.alex,
    progress: 65,
    description: "Complete the remaining 6 hero and empty-state illustrations.",
  },
  {
    id: "t2",
    title: "Review Q4 analytics dashboard",
    project: "Data Platform",
    dueDate: daysFromNow(1),
    priority: "urgent",
    status: "review",
    assignee: people.sara,
    progress: 90,
  },
  {
    id: "t3",
    title: "Write API integration docs",
    project: "Design System",
    dueDate: daysFromNow(2),
    priority: "medium",
    status: "todo",
    assignee: people.david,
    progress: 15,
  },
  {
    id: "t4",
    title: "Ship dark mode to production",
    project: "Mobile App",
    dueDate: daysFromNow(3),
    priority: "high",
    status: "inProgress",
    assignee: people.nina,
    progress: 55,
  },
  {
    id: "t5",
    title: "Prepare campaign landing page",
    project: "Marketing Site",
    dueDate: daysFromNow(-2),
    priority: "urgent",
    status: "inProgress",
    assignee: people.omar,
    progress: 40,
  },
  {
    id: "t6",
    title: "Refactor auth token refresh flow",
    project: "Mobile App",
    dueDate: daysFromNow(5),
    priority: "medium",
    status: "todo",
    assignee: people.emma,
    progress: 10,
  },
  {
    id: "t7",
    title: "Design empty-state component set",
    project: "Design System",
    dueDate: daysFromNow(1),
    priority: "low",
    status: "review",
    assignee: people.alex,
    progress: 80,
  },
  {
    id: "t8",
    title: "Accessibility audit — keyboard flows",
    project: "Website Redesign",
    dueDate: daysFromNow(7),
    priority: "medium",
    status: "todo",
    assignee: people.sara,
    progress: 5,
  },
  {
    id: "t9",
    title: "Optimize image pipeline & CDN cache",
    project: "Data Platform",
    dueDate: daysFromNow(-1),
    priority: "high",
    status: "blocked",
    assignee: people.david,
    progress: 30,
  },
  {
    id: "t10",
    title: "Publish v2.4 release notes",
    project: "Marketing Site",
    dueDate: daysFromNow(4),
    priority: "low",
    status: "completed",
    assignee: people.nina,
    progress: 100,
  },
  {
    id: "t11",
    title: "Prototype AI task suggestions",
    project: "Data Platform",
    dueDate: daysFromNow(9),
    priority: "medium",
    status: "inProgress",
    assignee: people.emma,
    progress: 25,
  },
  {
    id: "t12",
    title: "Update pricing page copy",
    project: "Website Redesign",
    dueDate: daysFromNow(2),
    priority: "low",
    status: "completed",
    assignee: people.omar,
    progress: 100,
  },
];

export interface ActivityItem {
  id: string;
  user: Person;
  actionKey: string;
  target: string;
  minutesAgo: number;
  color: string;
}

export const activities: ActivityItem[] = [
  { id: "a1", user: people.sara, actionKey: "activity.completedTask", target: "Q4 analytics dashboard", minutesAgo: 8, color: "#3ECF8E" },
  { id: "a2", user: people.david, actionKey: "activity.commentedOn", target: "API integration docs", minutesAgo: 32, color: "#5B9CFF" },
  { id: "a3", user: people.nina, actionKey: "activity.uploadedFile", target: "Mobile App", minutesAgo: 75, color: "#A99AFF" },
  { id: "a4", user: people.omar, actionKey: "activity.movedTask", target: "Marketing Site", minutesAgo: 140, color: "#FFB259" },
  { id: "a5", user: people.emma, actionKey: "activity.createdTask", target: "AI task suggestions", minutesAgo: 310, color: "#54D6E8" },
  { id: "a6", user: people.alex, actionKey: "activity.joinedProject", target: "Design System", minutesAgo: 1200, color: "#7866FF" },
];

export interface NotificationItem {
  id: string;
  type: "mention" | "task" | "system" | "comment";
  titleKey: string;
  titleFallback: string;
  body: string;
  minutesAgo: number;
  read: boolean;
}

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    type: "mention",
    titleKey: "activity.commentedOn",
    titleFallback: "Sara mentioned you in a comment",
    body: "“Can you take a look at the final metrics before we ship?” — Q4 analytics dashboard",
    minutesAgo: 6,
    read: false,
  },
  {
    id: "n2",
    type: "task",
    titleKey: "activity.completedTask",
    titleFallback: "Task completed",
    body: "David completed “Publish v2.4 release notes” in Marketing Site",
    minutesAgo: 42,
    read: false,
  },
  {
    id: "n3",
    type: "comment",
    titleKey: "activity.commentedOn",
    titleFallback: "New comment on your task",
    body: "Nina: “The dark mode tokens look great — merging this afternoon.”",
    minutesAgo: 95,
    read: false,
  },
  {
    id: "n4",
    type: "system",
    titleKey: "nav.settings",
    titleFallback: "Weekly digest is ready",
    body: "Your productivity report for this week is ready to view.",
    minutesAgo: 320,
    read: true,
  },
  {
    id: "n5",
    type: "mention",
    titleKey: "activity.invitedTo",
    titleFallback: "Project invitation",
    body: "Omar invited you to collaborate on “Marketing Site”.",
    minutesAgo: 900,
    read: true,
  },
  {
    id: "n6",
    type: "task",
    titleKey: "tasks.dueSoon",
    titleFallback: "Deadline approaching",
    body: "“Review Q4 analytics dashboard” is due tomorrow.",
    minutesAgo: 1300,
    read: true,
  },
];

export interface Note {
  id: string;
  title: string;
  body: string;
  updatedAt: Date;
  pinned: boolean;
  accent: string;
  tag: string;
}

export const notes: Note[] = [
  {
    id: "nt1",
    title: "Sprint 24 retro ideas",
    body: "What went well: paired design reviews. What to improve: spec handoff time. Try async Loom walkthroughs next sprint.",
    updatedAt: daysFromNow(-1),
    pinned: true,
    accent: "from-[#7866FF] to-[#5B9CFF]",
    tag: "Team",
  },
  {
    id: "nt2",
    title: "Glass UI do's & don'ts",
    body: "Keep blur ≥ 20px on large surfaces. Never stack more than two translucent layers. Contrast first, translucency second.",
    updatedAt: daysFromNow(-2),
    pinned: true,
    accent: "from-[#54D6E8] to-[#5B9CFF]",
    tag: "Design",
  },
  {
    id: "nt3",
    title: "1:1 with Sara — agenda",
    body: "Career growth check-in, Q1 goals draft, and feedback on the new analytics IA.",
    updatedAt: daysFromNow(-3),
    pinned: false,
    accent: "from-[#FF8A9B] to-[#A99AFF]",
    tag: "Personal",
  },
  {
    id: "nt4",
    title: "Launch checklist v2.4",
    body: "Release notes, changelog, feature flags off, CDN purge, status page update, announce in #general.",
    updatedAt: daysFromNow(-4),
    pinned: false,
    accent: "from-[#3ECF8E] to-[#54D6E8]",
    tag: "Product",
  },
  {
    id: "nt5",
    title: "Reading list",
    body: "Refactoring UI (again), Shape Up, The Mom Test, and that Refactoring Gamer UI article someone shared.",
    updatedAt: daysFromNow(-6),
    pinned: false,
    accent: "from-[#FFB259] to-[#FF8A9B]",
    tag: "Learning",
  },
  {
    id: "nt6",
    title: "RTL checklist",
    body: "Mirror paddings, logical properties everywhere, test charts with Persian numerals, icon direction except universal arrows.",
    updatedAt: daysFromNow(-8),
    pinned: false,
    accent: "from-[#A99AFF] to-[#7866FF]",
    tag: "Design",
  },
];

// ---------------------- Chart data ----------------------

export const weeklyActivity = [
  { day: "Mon", created: 12, completed: 9 },
  { day: "Tue", created: 16, completed: 13 },
  { day: "Wed", created: 11, completed: 10 },
  { day: "Thu", created: 19, completed: 15 },
  { day: "Fri", created: 14, completed: 12 },
  { day: "Sat", created: 7, completed: 6 },
  { day: "Sun", created: 9, completed: 8 },
];

export const taskStatusData = [
  { name: "status.completed", value: 42, color: "#3ECF8E" },
  { name: "status.inProgress", value: 26, color: "#7866FF" },
  { name: "status.todo", value: 20, color: "#5B9CFF" },
  { name: "status.review", value: 12, color: "#FFB259" },
];

export const monthlyPerformance = [
  { month: "Jul", completed: 64, created: 78 },
  { month: "Aug", completed: 72, created: 82 },
  { month: "Sep", completed: 69, created: 75 },
  { month: "Oct", completed: 88, created: 94 },
  { month: "Nov", completed: 96, created: 102 },
  { month: "Dec", completed: 84, created: 90 },
];

export const projectDistribution = [
  { name: "Website Redesign", value: 32, color: "#7866FF" },
  { name: "Mobile App", value: 26, color: "#5B9CFF" },
  { name: "Design System", value: 18, color: "#54D6E8" },
  { name: "Marketing Site", value: 14, color: "#FF8A9B" },
  { name: "Data Platform", value: 10, color: "#3ECF8E" },
];

export const teamPerformance = [
  { name: "Alex Morgan", completed: 48, total: 52, gradient: "from-[#7866FF] to-[#5B9CFF]", initials: "AM" },
  { name: "Sara Lindqvist", completed: 44, total: 48, gradient: "from-[#54D6E8] to-[#5B9CFF]", initials: "SL" },
  { name: "David Chen", completed: 39, total: 47, gradient: "from-[#FF8A9B] to-[#A99AFF]", initials: "DC" },
  { name: "Nina Petrova", completed: 41, total: 45, gradient: "from-[#3ECF8E] to-[#54D6E8]", initials: "NP" },
  { name: "Omar Farouk", completed: 33, total: 42, gradient: "from-[#FFB259] to-[#FF8A9B]", initials: "OF" },
];

export const stats = {
  totalTasks: 284,
  completedTasks: 186,
  inProgress: 62,
  overdue: 14,
  totalChange: 12.4,
  completedChange: 18.2,
  inProgressChange: 4.6,
  overdueChange: -8.1,
};

// Kanban board data
export interface KanbanCard {
  id: string;
  title: string;
  project: string;
  priority: Priority;
  assignee: Person;
  dueDate: Date;
  comments: number;
  attachments: number;
}

export const kanbanColumns: { id: string; titleKey: string; cards: KanbanCard[] }[] = [
  {
    id: "col-todo",
    titleKey: "status.todo",
    cards: [
      { id: "k1", title: "Write API integration docs", project: "Design System", priority: "medium", assignee: people.david, dueDate: daysFromNow(2), comments: 3, attachments: 1 },
      { id: "k2", title: "Accessibility audit — keyboard flows", project: "Website Redesign", priority: "medium", assignee: people.sara, dueDate: daysFromNow(7), comments: 1, attachments: 0 },
      { id: "k3", title: "Refactor auth token refresh flow", project: "Mobile App", priority: "low", assignee: people.emma, dueDate: daysFromNow(5), comments: 2, attachments: 2 },
    ],
  },
  {
    id: "col-progress",
    titleKey: "status.inProgress",
    cards: [
      { id: "k4", title: "Finalize onboarding illustrations", project: "Website Redesign", priority: "high", assignee: people.alex, dueDate: daysFromNow(0), comments: 8, attachments: 3 },
      { id: "k5", title: "Ship dark mode to production", project: "Mobile App", priority: "high", assignee: people.nina, dueDate: daysFromNow(3), comments: 5, attachments: 1 },
      { id: "k6", title: "Prototype AI task suggestions", project: "Data Platform", priority: "medium", assignee: people.emma, dueDate: daysFromNow(9), comments: 4, attachments: 0 },
    ],
  },
  {
    id: "col-review",
    titleKey: "status.review",
    cards: [
      { id: "k7", title: "Review Q4 analytics dashboard", project: "Data Platform", priority: "urgent", assignee: people.sara, dueDate: daysFromNow(1), comments: 12, attachments: 2 },
      { id: "k8", title: "Design empty-state component set", project: "Design System", priority: "low", assignee: people.alex, dueDate: daysFromNow(1), comments: 6, attachments: 4 },
    ],
  },
  {
    id: "col-done",
    titleKey: "status.completed",
    cards: [
      { id: "k9", title: "Publish v2.4 release notes", project: "Marketing Site", priority: "low", assignee: people.nina, dueDate: daysFromNow(-1), comments: 2, attachments: 1 },
      { id: "k10", title: "Update pricing page copy", project: "Website Redesign", priority: "low", assignee: people.omar, dueDate: daysFromNow(-2), comments: 1, attachments: 0 },
    ],
  },
];

// Calendar events keyed by day-of-month offset from the 1st of the shown month
export const calendarEvents: Record<number, { title: string; color: string; time: string }[]> = {
  2: [{ title: "Sprint planning", color: "#7866FF", time: "09:30" }],
  4: [
    { title: "Design review", color: "#5B9CFF", time: "11:00" },
    { title: "1:1 with Sara", color: "#54D6E8", time: "15:00" },
  ],
  8: [{ title: "Marketing sync", color: "#FF8A9B", time: "10:00" }],
  11: [{ title: "Release v2.4", color: "#3ECF8E", time: "13:00" }],
  14: [
    { title: "Team retro", color: "#A99AFF", time: "16:00" },
    { title: "Client demo", color: "#FFB259", time: "18:30" },
  ],
  17: [{ title: "Design critique", color: "#5B9CFF", time: "10:30" }],
  19: [{ title: "Roadmap workshop", color: "#7866FF", time: "09:00" }],
  22: [{ title: "All-hands", color: "#54D6E8", time: "14:00" }],
  24: [{ title: "Sprint demo", color: "#3ECF8E", time: "11:30" }],
  27: [{ title: "1:1 with David", color: "#FF8A9B", time: "15:30" }],
  29: [{ title: "Monthly review", color: "#A99AFF", time: "10:00" }],
};
