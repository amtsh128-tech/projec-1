import { format, formatDistanceToNow } from "date-fns";

/** "3 hours ago" style relative time. */
export function relativeTime(iso: string): string {
  return formatDistanceToNow(new Date(iso), { addSuffix: true });
}

/** Compact due-date label, e.g. "Fri, Dec 19 · 17:00". */
export function dueLabel(iso: string): string {
  return format(new Date(iso), "EEE, MMM d · HH:mm");
}

export function isOverdue(iso: string): boolean {
  return new Date(iso).getTime() < Date.now();
}

/** Long-form date for page headers, e.g. "Friday, December 19, 2026". */
export function longDate(date: Date = new Date()): string {
  return format(date, "EEEE, MMMM d, yyyy");
}

export function greeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
