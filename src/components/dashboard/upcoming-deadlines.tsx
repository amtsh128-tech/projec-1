import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { priorityBadgeVariant, statusBadgeVariant, PRIORITY_LABELS, STATUS_LABELS } from "@/lib/task-meta";
import { cn } from "@/lib/utils";
import { dueLabel, isOverdue, relativeTime } from "@/utils/dates";
import type { UpcomingDeadline } from "@/types";

/** Deadlines list — real navigation target for the Tasks page (Phase 5). */
export function UpcomingDeadlines({ deadlines }: { deadlines: UpcomingDeadline[] }) {
  const sorted = [...deadlines].sort(
    (a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()
  );

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1.5">
          <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
          <CardDescription>Next tasks due</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/tasks" aria-label="View all tasks">
            All tasks
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="pb-6">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <CalendarClock className="size-8 text-muted-foreground/50" aria-hidden />
            <p className="text-sm font-medium">No upcoming deadlines</p>
            <p className="text-xs text-muted-foreground">
              Enjoy the calm — new deadlines will show up here.
            </p>
          </div>
        ) : (
          <ul className="space-y-1">
            {sorted.map((deadline) => {
              const overdue = isOverdue(deadline.dueAt);
              return (
                <li key={deadline.id}>
                  <Link
                    href="/tasks"
                    className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        overdue ? "bg-destructive" : "bg-primary/70"
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {deadline.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-xs tabular-nums",
                          overdue ? "font-medium text-destructive" : "text-muted-foreground"
                        )}
                      >
                        {overdue ? "Overdue · " : ""}
                        {dueLabel(deadline.dueAt)}
                        <span className="mx-1 text-muted-foreground/50">·</span>
                        {relativeTime(deadline.dueAt)}
                      </span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <Badge variant={priorityBadgeVariant(deadline.priority)} className="text-[10px]">
                        {PRIORITY_LABELS[deadline.priority]}
                      </Badge>
                      <Badge variant={statusBadgeVariant(deadline.status)} className="text-[10px] font-normal">
                        {STATUS_LABELS[deadline.status]}
                      </Badge>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
