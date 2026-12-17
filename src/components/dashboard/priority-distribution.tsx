import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PRIORITY_COLORS, PRIORITY_LABELS } from "@/lib/task-meta";
import type { PrioritySlice } from "@/types";

/** Horizontal bar list showing how work is distributed by priority. */
export function PriorityDistribution({ data }: { data: PrioritySlice[] }) {
  const max = Math.max(...data.map((slice) => slice.count), 1);
  const total = data.reduce((sum, slice) => sum + slice.count, 0);

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Priority Distribution</CardTitle>
        <CardDescription>
          {total} tasks across all priority levels
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        {data.map((slice) => (
          <div key={slice.priority} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: PRIORITY_COLORS[slice.priority] }}
                  aria-hidden
                />
                {PRIORITY_LABELS[slice.priority]}
              </span>
              <span className="text-muted-foreground tabular-nums">
                {slice.count}
                <span className="ml-1.5 text-xs">
                  {total > 0 ? Math.round((slice.count / total) * 100) : 0}%
                </span>
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={slice.count}
              aria-valuemin={0}
              aria-valuemax={max}
              aria-label={`${PRIORITY_LABELS[slice.priority]}: ${slice.count} tasks`}
              className="h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(slice.count / max) * 100}%`,
                  backgroundColor: PRIORITY_COLORS[slice.priority],
                }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
