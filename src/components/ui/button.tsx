import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "button-gradient gap-4 pr-5 text-white hover:text-white hover:brightness-110",
        outline: "border border-border bg-white text-heading hover:border-primary/40 hover:bg-field hover:text-primary",
        onDark: "border border-white/80 text-white hover:bg-white/10 hover:text-white",
      },
      size: {
        default: "min-h-11",
        lg: "min-h-13 px-7 text-[15px]",
        sm: "min-h-10 px-5 text-[13px]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
