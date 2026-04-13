import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
// import { Slot, Slottable } from "@radix-ui/react-slot";
import React from "react";
import { Slot } from "./slot";
import Spinner from "./spinner";

const buttonVariants = cva(
  "relative inline-flex  items-center space-x-2 justify-center whitespace-nowrap p-big ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 data-[disabled]:pointer-events-none data-[loading]:pointer-events-none data-[disabled]:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-background border-primary border-2 hover:bg-primary/90 hover:border-primary/90",
        outline:
          "border-2 text-primary border-primary bg-background hover:bg-primary hover:text-background",
        accent:
          "bg-background-1 border-2 border-background-1 hover:border-background-1/80 text-primary hover:bg-background-1/80",
        "accent-outline":
          "bg-background-1 border-2 border-primary text-primary hover:bg-background-1/80",
      },
      size: {
        default: "h-12 ",
        lg: "h-14",
      },
      px: {
        default: "px-8",
        lg: "px-12",
      },
      corners: {
        default: "rounded-xl",
        full: "rounded-full",
        none: "rounded-none",
      },
      align: {
        default: "flex-shrink-0",
        stretch: "flex-shrink-0 flex-grow self-stretch",
        "stretch-sm":
          "flex-shrink-0 flex-grow sm:flex-grow-0 self-stretch sm:self-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      corners: "default",
      align: "default",
      px: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean | string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      align,
      corners,
      px,
      loading = false,
      children,
      asChild = false,
      ...props
    },
    ref
  ) => {
    return (
      <Slot
        asChild={asChild}
        child={children}
        defaultComponent="button"
        data-disabled={props.disabled || undefined}
        data-loading={loading || undefined}
        className={cn(
          buttonVariants({ variant, corners, px, align, size, className })
        )}
        {...props}
        ref={ref}
      >
        {(child) => {
          return loading ? (
            <>
              <Spinner size={"sm"} />
              <span className="text-lg leading-none">
                {typeof loading === "boolean" ? "Loading" : loading}
              </span>
            </>
          ) : (
            <>{child}</>
          );
        }}
      </Slot>
    );
  }
);
Button.displayName = "Button";
export { Button };
