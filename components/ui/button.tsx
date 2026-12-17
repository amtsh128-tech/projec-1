import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-glass press-scale focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-primary text-white shadow-glow-primary hover:shadow-[0_12px_40px_rgba(120,102,255,0.45)] hover:-translate-y-0.5",
        secondary:
          "glass text-text-primary border border-glass-line hover:border-primary/40 hover:text-primary",
        glass:
          "glass text-text-primary hover:border-primary/40 hover:text-primary hover:-translate-y-0.5",
        ghost:
          "text-text-secondary hover:text-text-primary hover:bg-white/40 dark:hover:bg-white/5",
        destructive:
          "bg-gradient-to-br from-[#FF6B81] to-[#FF8A9B] text-white shadow-[0_8px_24px_rgba(255,107,129,0.35)] hover:-translate-y-0.5",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 px-3 text-xs rounded-lg",
        lg: "h-12 px-7 text-[0.95rem] rounded-xl",
        icon: "h-9 w-9 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
