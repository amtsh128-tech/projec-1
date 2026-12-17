import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-8">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-80" />
        <Skeleton className="mt-5 h-4 w-full max-w-xl" />
        <Skeleton className="mt-2 h-4 w-2/3 max-w-lg" />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-2.5">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-8 w-16" />
              </div>
              <Skeleton className="size-11 rounded-2xl" />
            </div>
            <Skeleton className="mt-4 h-5 w-32 rounded-full" />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="glass-card p-6 xl:col-span-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-2 h-3.5 w-64" />
          <Skeleton className="mt-6 h-[260px] w-full rounded-2xl" />
        </div>
        <div className="glass-card p-6">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="mt-2 h-3.5 w-48" />
          <Skeleton className="mx-auto mt-6 size-[200px] rounded-full" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
