import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, icon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <div className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-text-secondary [&_svg]:size-4">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "glass-input flex h-11 w-full rounded-xl px-4 py-2 text-sm text-text-primary placeholder:text-text-secondary/70",
            icon && "ps-10",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "glass-input flex min-h-[96px] w-full rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 resize-none",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Input, Textarea };
