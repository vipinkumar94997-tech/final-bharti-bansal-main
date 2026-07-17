import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-all [&_svg]:duration-300 active:scale-[0.96] overflow-hidden isolate",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground shadow-[0_4px_14px_-2px_hsl(var(--primary)/0.45)] hover:shadow-[0_10px_30px_-5px_hsl(var(--primary)/0.6)] hover:-translate-y-1 hover:scale-[1.02] hover:[&_svg]:translate-x-1 hover:[&_svg]:rotate-6 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out after:absolute after:inset-0 after:rounded-[inherit] after:bg-gradient-to-t after:from-white/0 after:to-white/20 after:opacity-0 hover:after:opacity-100 after:transition-opacity",
        destructive:
          "bg-gradient-to-br from-destructive to-destructive/80 text-destructive-foreground shadow-[0_4px_14px_-2px_hsl(var(--destructive)/0.45)] hover:shadow-[0_10px_30px_-5px_hsl(var(--destructive)/0.6)] hover:-translate-y-1 hover:animate-[wiggle_0.4s_ease-in-out] hover:[&_svg]:rotate-12 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700",
        outline:
          "border-2 border-primary bg-transparent text-primary shadow-sm hover:text-primary-foreground hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_hsl(var(--primary)/0.5)] hover:[&_svg]:translate-x-1 before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-r before:from-primary before:to-primary/80 before:scale-x-0 before:origin-left before:transition-transform before:duration-400 before:ease-out hover:before:scale-x-100",
        secondary:
          "bg-gradient-to-br from-secondary to-secondary/70 text-secondary-foreground shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.03] hover:[&_svg]:rotate-12 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-foreground/10 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700",
        ghost:
          "hover:bg-accent hover:text-accent-foreground hover:scale-[1.06] hover:shadow-md hover:[&_svg]:scale-110 transition-all duration-200",
        link:
          "text-primary underline-offset-4 hover:[&_svg]:translate-x-1 after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:bg-gradient-to-r after:from-primary after:to-primary/60 after:transition-all after:duration-300 hover:after:w-[calc(100%-1rem)]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
