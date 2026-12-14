import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
const variants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full cursor-pointer transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-orange-400",
  {
    variants: {
      variant: {
        outline:
          "border border-white/12 bg-white/4 hover:bg-white/10 h-10 px-4 text-sm font-medium aria-pressed:bg-primary aria-pressed:text-black aria-pressed:border-primary",
        ghost: "hover:bg-white/5",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);
export function Button({
  className,
  variant,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof variants>) {
  return (
    <button
      type="button"
      data-slot="button"
      className={twMerge(variants({ variant }), className)}
      {...props}
    />
  );
}
