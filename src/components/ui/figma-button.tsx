"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";

const figmaButtonVariants = cva(
  "shadow-[0_0_0_3px_#000000_inset] bg-transparent border border-black dark:border-amber-100 dark:text-amber-100 text-black rounded-lg font-bold transform hover:-translate-y-1 transition duration-400 inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "shadow-[0_0_0_3px_#000000_inset] dark:shadow-[0_0_0_3px_#ffffff_inset]",
        primary: "shadow-[0_0_0_3px_#7c3aed_inset] border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400",
        success: "shadow-[0_0_0_3px_#059669_inset] border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400",
        warning: "shadow-[0_0_0_3px_#d97706_inset] border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400",
        danger: "shadow-[0_0_0_3px_#dc2626_inset] border-red-600 text-red-600 dark:border-red-400 dark:text-red-400",
        ghost: "shadow-[0_0_0_2px_transparent_inset] border-transparent hover:shadow-[0_0_0_2px_#000000_inset] hover:border-black dark:hover:shadow-[0_0_0_2px_#ffffff_inset] dark:hover:border-white",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-4 py-1.5 text-xs",
        lg: "h-12 px-8 py-3 text-base",
        xl: "h-14 px-10 py-4 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface FigmaButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof figmaButtonVariants> {}

const FigmaButton = forwardRef<HTMLButtonElement, FigmaButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(figmaButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

FigmaButton.displayName = "FigmaButton";

export { FigmaButton, figmaButtonVariants };
