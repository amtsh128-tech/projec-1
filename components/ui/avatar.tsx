import * as React from "react";
import { cn } from "@/lib/utils";

const sizeMap = {
  xs: "size-6 text-[9px]",
  sm: "size-8 text-[11px]",
  md: "size-10 text-xs",
  lg: "size-12 text-sm",
  xl: "size-20 text-xl",
} as const;

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  initials: string;
  gradient?: string;
  size?: keyof typeof sizeMap;
  ring?: boolean;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ initials, gradient = "from-[#7866FF] to-[#5B9CFF]", size = "md", ring, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white shadow-md",
        gradient,
        sizeMap[size],
        ring && "ring-2 ring-white/60 dark:ring-white/15",
        className
      )}
      {...props}
    >
      {initials}
    </div>
  )
);
Avatar.displayName = "Avatar";

function AvatarGroup({
  people,
  max = 4,
  size = "sm",
}: {
  people: { initials: string; gradient?: string; name: string }[];
  max?: number;
  size?: keyof typeof sizeMap;
}) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div className="flex items-center -space-x-2 rtl:space-x-reverse">
      {shown.map((p) => (
        <Avatar
          key={p.name}
          initials={p.initials}
          gradient={p.gradient}
          size={size}
          ring
          title={p.name}
        />
      ))}
      {extra > 0 && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-text-secondary/15 font-semibold text-text-secondary ring-2 ring-white/60 dark:ring-white/10",
            sizeMap[size]
          )}
        >
          +{extra}
        </div>
      )}
    </div>
  );
}

export { Avatar, AvatarGroup };
