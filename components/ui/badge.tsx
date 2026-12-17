import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary/12 text-primary border border-primary/20",
        success: "bg-[#3ECF8E]/12 text-[#1FA971] border border-[#3ECF8E]/25 dark:text-[#5FE3AE]",
        warning: "bg-[#FFB259]/14 text-[#C77B1D] border border-[#FFB259]/30 dark:text-[#FFC97E]",
        danger: "bg-[#FF6B81]/12 text-[#D8445C] border border-[#FF6B81]/25 dark:text-[#FF8FA0]",
        info: "bg-[#5B9CFF]/12 text-[#3B76D6] border border-[#5B9CFF]/25 dark:text-[#8FBBFF]",
        violet: "bg-[#A99AFF]/14 text-[#6250E8] border border-[#A99AFF]/30 dark:text-[#C4B8FF]",
        neutral:
          "bg-text-secondary/10 text-text-secondary border border-text-secondary/15",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span className="size-1.5 rounded-full bg-current glow-dot" />
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
