import {
  ArrowRightLeft,
  CheckCircle2,
  MessageSquare,
  PlusCircle,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { relativeTime } from "@/utils/dates";
import type { ActivityType, RecentActivity } from "@/types";

const ACTIVITY_META: Record<
  ActivityType,
  { icon: LucideIcon; chipClass: string; label: string }
> = {
  created: { icon: PlusCircle, chipClass: "bg-info/15 text-info", label: "Created" },
  completed: { icon: CheckCircle2, chipClass: "bg-success/15 text-success", label: "Completed" },
  updated: { icon: ArrowRightLeft, chipClass: "bg-primary/15 text-primary", label: "Updated" },
  commented: { icon: MessageSquare, chipClass: "bg-warning/15 text-warning", label: "Commented" },
  assigned: { icon: UserPlus, chipClass: "bg-secondary text-secondary-foreground", label: "Assigned" },
};

/** Activity feed shown on the dashboard. */
export function RecentActivities({ activities }: { activities: RecentActivity[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Recent Activities</CardTitle>
        <CardDescription>Latest changes across your workspace</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        {activities.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No activity yet — start by creating a task.
          </p>
        ) : (
          <ol className="relative space-y-4 before:absolute before:inset-y-2 before:start-[19px] before:w-px before:bg-border">
            {activities.map((activity) => {
              const meta = ACTIVITY_META[activity.type];
              const Icon = meta.icon;

              return (
                <li key={activity.id} className="relative flex items-start gap-3">
                  <span
                    className={cn(
                      "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border bg-background",
                      meta.chipClass
                    )}
                    aria-hidden
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1 pt-0.5">
                    <span className="block text-sm leading-snug">
                      {activity.description}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {meta.label} · {relativeTime(activity.at)}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
